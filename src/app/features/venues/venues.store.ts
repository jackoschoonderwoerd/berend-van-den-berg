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
    doc,
    query,
    orderBy
} from '@angular/fire/firestore';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { Venue } from './venue.model';



interface VenuesState {
    venues: Venue[];
    loading: boolean;
}

const initialState: VenuesState = {
    venues: [],
    loading: true
};

export const VenuesStore = signalStore(
    { providedIn: 'root' },

    withState(initialState),

    withComputed(store => ({
        venueCount: computed(() => store.venues().length)
    })),

    withMethods((store, firestore = inject(Firestore)) => {
        const venuesRef = collection(firestore, 'venues');

        return {
            async addVenue(venue: Omit<Venue, 'id'>) {
                const docRef = await addDoc(venuesRef, venue);
                return docRef.id;
            },

            async updateVenue(id: string, changes: Partial<Venue>) {
                const { id: _ignored, ...data } = changes;
                await updateDoc(doc(venuesRef, id), data);
            },

            async deleteVenue(id: string) {
                await deleteDoc(doc(venuesRef, id));
            }
        };
    }),

    withHooks({
        onInit(store) {
            const firestore = inject(Firestore);

            const venuesQuery = query(
                collection(firestore, 'venues'),
                orderBy('name', 'asc')
            );

            (collectionData(venuesQuery, {
                idField: 'id'
            }) as Observable<Venue[]>)
                .pipe(takeUntilDestroyed())
                .subscribe({
                    next: venues => {
                        patchState(store, {
                            venues,
                            loading: false
                        });
                    },
                    error: error => {
                        console.error('Error loading venues:', error);
                        patchState(store, { loading: false });
                    }
                });
        }
    })
);
