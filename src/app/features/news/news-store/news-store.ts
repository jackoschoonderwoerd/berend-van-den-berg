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
    orderBy,
    Timestamp
} from '@angular/fire/firestore';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { NewsItem } from '../news-item.model';






interface NewsState {
    newsItems: NewsItem[];
    loading: boolean;
}

const initialState: NewsState = {
    newsItems: [],
    loading: true
};

interface NewsDocument {
    id: string;
    publishedAt: Timestamp;

    titleNl: string;
    titleEn: string;

    contentNl: string;
    contentEn: string;

    imageUrl?: string;
    imagePath?: string;
    visible: boolean;
}

function toFirestore(item: Omit<NewsItem, 'id'>) {
    return {
        publishedAt: Timestamp.fromDate(item.publishedAt),
        titleNl: item.titleNl,
        titleEn: item.titleEn,
        contentNl: item.contentNl,
        contentEn: item.contentEn,
        imageUrl: item.imageUrl ?? '',
        imagePath: item.imagePath ?? '',
        visible: item.visible
    };
}

export const NewsStore = signalStore(
    { providedIn: 'root' },

    withState(initialState),

    withComputed(store => ({
        visibleNewsItems: computed(() =>
            store.newsItems().filter(item =>
                item.visible &&
                item.publishedAt <= new Date()
            )
        )
    })),

    withMethods((store, firestore = inject(Firestore)) => {
        const newsRef = collection(firestore, 'news');

        return {
            async addNewsItem(item: Omit<NewsItem, 'id'>) {
                const docRef = await addDoc(
                    newsRef,
                    toFirestore(item)
                );

                return docRef.id;
            },

            async updateNewsItem(
                id: string,
                item: Omit<NewsItem, 'id'>
            ) {
                await updateDoc(
                    doc(newsRef, id),
                    toFirestore(item)
                );
            },

            async deleteNewsItem(id: string) {
                await deleteDoc(doc(newsRef, id));
            }
        };
    }),

    withHooks({
        onInit(store) {
            const firestore = inject(Firestore);

            const newsQuery = query(
                collection(firestore, 'news'),
                orderBy('publishedAt', 'desc')
            );

            (collectionData(newsQuery, {
                idField: 'id'
            }) as Observable<NewsDocument[]>)
                .pipe(takeUntilDestroyed())
                .subscribe({
                    next: documents => {
                        const newsItems: NewsItem[] =
                            documents.map(item => ({
                                id: item.id,
                                publishedAt: item.publishedAt.toDate(),

                                titleNl: item.titleNl ?? '',
                                titleEn: item.titleEn ?? '',

                                contentNl: item.contentNl ?? '',
                                contentEn: item.contentEn ?? '',

                                imageUrl: item.imageUrl,
                                imagePath: item.imagePath,
                                visible: item.visible
                            }));

                        patchState(store, {
                            newsItems,
                            loading: false
                        });
                    },

                    error: error => {
                        console.error(
                            'Error loading news:',
                            error
                        );

                        patchState(store, {
                            loading: false
                        });
                    }
                });
        }
    })
);
