import { Component, computed, inject, signal } from '@angular/core';

import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


import { ConcertEditor } from './concert-editor/concert-editor';
import { ConcertsStore } from './concerts.store';
import { VenuesStore } from '../venues/venues.store';
import { AuthStore } from '../../auth/auth.store';
import { Concert } from './concert.model';
import { ConcertItem } from './concert-item/concert-item';
import { VenuesDialog } from './venues-dialog/venues-dialog';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-concerts',
    imports: [

        MatButtonModule,
        MatIconModule,
        RouterModule,
        ConcertItem
    ],
    templateUrl: './concerts.html',
    styleUrl: './concerts.scss'
})
export class Concerts {

    private readonly dialog = inject(MatDialog);

    readonly concertsStore = inject(ConcertsStore);
    readonly venuesStore = inject(VenuesStore);
    readonly authStore = inject(AuthStore);

    readonly deletingId = signal<string | null>(null);

    readonly upcomingConcerts = computed(() =>
        this.concertsStore.upcomingConcerts()
            .filter(concert =>
                concert.visible || this.authStore.isLoggedIn()
            )
    );

    readonly pastConcerts = computed(() =>
        this.concertsStore.pastConcerts()
            .filter(concert =>
                concert.visible || this.authStore.isLoggedIn()
            )
    );

    openVenuesDialog() {
        if (!this.authStore.isLoggedIn()) return;

        this.dialog.open(VenuesDialog, {
            width: '600px',
            maxWidth: '95vw',
            maxHeight: '90dvh'
        });
    }

    // getVenue(venueId: string) {
    //     return this.venuesStore.venues()
    //         .find(venue => venue.id === venueId);
    // }

    openConcertEditor(concert: Concert | null = null) {
        if (!this.authStore.isLoggedIn()) return;

        this.dialog.open(ConcertEditor, {
            width: '650px',
            maxWidth: '95vw',
            maxHeight: '90dvh',
            data: concert
        });
    }

    async deleteConcert(concert: Concert) {
        if (!this.authStore.isLoggedIn() || !concert.id) return;

        const confirmed = window.confirm(
            `Delete concert "${concert.title}"?`
        );

        if (!confirmed) return;

        this.deletingId.set(concert.id);

        try {
            await this.concertsStore.deleteConcert(concert.id);
        } catch (error) {
            console.error('Error deleting concert:', error);
            window.alert('Could not delete concert.');
        } finally {
            this.deletingId.set(null);
        }
    }
}
