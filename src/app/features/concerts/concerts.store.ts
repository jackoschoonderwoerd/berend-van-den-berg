import { computed, inject } from '@angular/core';
import {
    signalStore,
    withState,
    withComputed,
    withMethods,
    withHooks,
    patchState
} from '@ngrx/signals';

import {
    Firestore,
    collection,
    collectionData,
    addDoc,
    updateDoc,
    deleteDoc,
    deleteField,
    doc,
    query,
    orderBy,
    Timestamp
} from '@angular/fire/firestore';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { Concert } from './concert.model';



interface ConcertsState {
    concerts: Concert[];
    loading: boolean;
}

const initialState: ConcertsState = {
    concerts: [],
    loading: true
};

interface ConcertDocument {
    id: string;
    startAt: Timestamp;
    endAt?: Timestamp;
    title: string;
    venueId: string;
    descriptionNl?: string;
    descriptionEn?: string;
    website?: string;
    visible: boolean;
}

function toFirestore(concert: Omit<Concert, 'id'>) {
    return {
        title: concert.title,
        venueId: concert.venueId,
        startAt: Timestamp.fromDate(concert.startAt),
        ...(concert.endAt && {
            endAt: Timestamp.fromDate(concert.endAt)
        }),
        descriptionNl: concert.descriptionNl ?? '',
        descriptionEn: concert.descriptionEn ?? '',
        website: concert.website ?? '',
        visible: concert.visible
    };
}

export const ConcertsStore = signalStore(
    { providedIn: 'root' },

    withState(initialState),

    withComputed(store => ({
        upcomingConcerts: computed(() => {
            const now = new Date();

            return store.concerts()
                .filter(concert =>
                    (concert.endAt ?? concert.startAt) >= now
                )
                .sort((a, b) =>
                    a.startAt.getTime() - b.startAt.getTime()
                );
        }),

        pastConcerts: computed(() => {
            const now = new Date();

            return store.concerts()
                .filter(concert =>
                    (concert.endAt ?? concert.startAt) < now
                )
                .sort((a, b) =>
                    b.startAt.getTime() - a.startAt.getTime()
                );
        })
    })),

    withMethods((store, firestore = inject(Firestore)) => {
        const concertsRef = collection(firestore, 'concerts');

        return {
            async addConcert(concert: Omit<Concert, 'id'>) {
                await addDoc(concertsRef, toFirestore(concert));
            },

            async updateConcert(id: string, concert: Omit<Concert, 'id'>) {
                console.log('Updating concert:', id, concert);

                try {
                    const concertRef = doc(concertsRef, id);

                    await updateDoc(concertRef, {
                        ...toFirestore(concert),
                        endAt: concert.endAt
                            ? Timestamp.fromDate(concert.endAt)
                            : deleteField()
                    });

                    console.log('Concert successfully updated');

                } catch (error: unknown) {
                    console.error('Firestore update failed:', error);

                    if (error instanceof Error) {
                        console.error('Error name:', error.name);
                        console.error('Error message:', error.message);
                    }

                    throw error;
                }
            },

            async deleteConcert(id: string) {
                await deleteDoc(doc(concertsRef, id));
            }
        };
    }),

    withHooks({
        onInit(store) {
            const firestore = inject(Firestore);

            const concertsQuery = query(
                collection(firestore, 'concerts'),
                orderBy('startAt', 'asc')
            );

            (collectionData(concertsQuery, {
                idField: 'id'
            }) as Observable<ConcertDocument[]>)
                .pipe(takeUntilDestroyed())
                .subscribe({
                    next: documents => {
                        const concerts: Concert[] = documents.map(item => ({
                            id: item.id,
                            title: item.title,
                            venueId: item.venueId,
                            startAt: item.startAt.toDate(),
                            ...(item.endAt && {
                                endAt: item.endAt.toDate()
                            }),
                            descriptionNl: item.descriptionNl,
                            descriptionEn: item.descriptionEn,
                            website: item.website,
                            visible: item.visible
                        }));

                        patchState(store, {
                            concerts,
                            loading: false
                        });
                    },
                    error: error => {
                        console.error('Error loading concerts:', error);
                        patchState(store, { loading: false });
                    }
                });
        }
    })
);
