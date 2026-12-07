import { Component, computed, inject, signal } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { VenuesStore } from '../../venues/venues.store';
import { ConcertsStore } from '../concerts.store';
import { Venue } from '../../venues/venue.model';
import { VenueEditor } from '../../venues/venue-editor/venue-editor';


@Component({
    selector: 'app-venues-dialog',
    imports: [
        MatDialogModule,
        MatButtonModule,
        MatIconModule,
    ],
    templateUrl: './venues-dialog.html',
    styleUrl: './venues-dialog.scss'
})
export class VenuesDialog {

    private readonly dialog = inject(MatDialog);

    readonly venuesStore = inject(VenuesStore);
    readonly concertsStore = inject(ConcertsStore);

    readonly deletingId = signal<string | null>(null);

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
        if (!venue.id || this.usedVenueIds().has(venue.id)) {
            return;
        }

        if (!window.confirm(`Delete venue "${venue.name}"?`)) {
            return;
        }

        this.deletingId.set(venue.id);

        try {
            await this.venuesStore.deleteVenue(venue.id);
        } catch (error) {
            console.error('Error deleting venue:', error);
            window.alert('Could not delete venue.');
        } finally {
            this.deletingId.set(null);
        }
    }
}
