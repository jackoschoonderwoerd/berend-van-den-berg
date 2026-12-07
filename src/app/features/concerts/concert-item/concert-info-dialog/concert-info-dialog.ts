import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import {
    MAT_DIALOG_DATA,
    MatDialogModule
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Concert } from '../../concert.model';
import { VenuesStore } from '../../../venues/venues.store';




@Component({
    selector: 'app-concert-info-dialog',
    imports: [
        DatePipe,
        MatDialogModule,
        MatButtonModule
    ],
    templateUrl: './concert-info-dialog.html'
})
export class ConcertInfoDialog {
    readonly concert = inject<Concert>(MAT_DIALOG_DATA);
    readonly venuesStore = inject(VenuesStore);

    readonly venue = computed(() =>
        this.venuesStore.venues()
            .find(v => v.id === this.concert.venueId)
    );
}
