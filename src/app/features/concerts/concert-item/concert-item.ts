import { Component, input, output, inject, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Concert } from '../concert.model';
import { VenuesStore } from '../../venues/venues.store';
import { AuthStore } from '../../../auth/auth.store';
import { MatDialog } from '@angular/material/dialog';
import { ConcertInfoDialog } from './concert-info-dialog/concert-info-dialog';



@Component({
    selector: 'app-concert-item',
    imports: [
        DatePipe,
        MatButtonModule,
        MatIconModule
    ],
    templateUrl: './concert-item.html',
    styleUrl: './concert-item.scss'
})
export class ConcertItem {

    readonly concert = input.required<Concert>();
    readonly isAdmin = input(false);
    readonly deleting = input(false);

    readonly edit = output<Concert>();
    readonly delete = output<Concert>();

    readonly venuesStore = inject(VenuesStore);
    readonly authStore = inject(AuthStore);

    private readonly dialog = inject(MatDialog);

    readonly venue = computed(() =>
        this.venuesStore.venues()
            .find(v => v.id === this.concert().venueId)
    );

    openInfo() {
        this.dialog.open(ConcertInfoDialog, {
            width: '500px',
            maxWidth: '95vw',
            maxHeight: '90dvh',
            data: this.concert()
        });
    }

    getVenue(venueId: string) {
        return this.venuesStore.venues()
            .find(venue => venue.id === venueId);
    }
}
