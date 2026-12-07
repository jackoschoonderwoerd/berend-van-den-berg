import { Component, computed, inject } from '@angular/core';
import { VenuesStore } from './venues.store';
import { MatDialog } from '@angular/material/dialog';
import { Venue } from './venue.model';
import { VenueEditor } from './venue-editor/venue-editor';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ConcertsStore } from '../concerts/concerts.store';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
    selector: 'app-venues',
    imports: [MatIconModule, MatButtonModule, RouterLink, RouterModule],
    templateUrl: './venues.html',
    styleUrl: './venues.scss',
})
export class Venues {
    readonly venuesStore = inject(VenuesStore);

    readonly concertsStore = inject(ConcertsStore);

    private readonly dialog = inject(MatDialog);

    readonly usedVenueIds = computed(() =>
        new Set(
            this.concertsStore.concerts()
                .map(concert => concert.venueId)
        )
    );

    openVenueEditor(venue: Venue | null = null) {
        this.dialog.open(VenueEditor, {
            width: '500px',
            maxWidth: '95vw',
            maxHeight: '90dvh',
            data: venue
        });
    }


    async deleteVenue(venue: Venue) {
        if (!venue.id || this.concertsStore.loading()) return;

        if (this.usedVenueIds().has(venue.id)) {
            return;
        }

        if (!confirm(`Delete venue "${venue.name}"?`)) {
            return;
        }

        try {
            await this.venuesStore.deleteVenue(venue.id);
        } catch (error) {
            console.error('Error deleting venue:', error);
        }
    }
}
