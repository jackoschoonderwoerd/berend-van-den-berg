import { Component, inject, signal } from '@angular/core';
import {
    FormBuilder,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';
import {
    MAT_DIALOG_DATA,
    MatDialog,
    MatDialogModule,
    MatDialogRef
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ConcertsStore } from '../concerts.store';
import { VenuesStore } from '../../venues/venues.store';
import { Concert } from '../concert.model';
import { VenueEditor } from '../../venues/venue-editor/venue-editor';

// import { Concert } from '../models/concert.model';
// import { ConcertsStore } from '../stores/concerts.store';
// import { VenuesStore } from '../stores/venues.store';
// import { VenueEditor } from '../venue-editor/venue-editor';

function dateString(date?: Date): string {
    if (!date) return '';

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function timeString(date?: Date): string {
    if (!date) return '';

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${hours}:${minutes}`;
}

function parseDateTime(date: string, time: string): Date {
    const [year, month, day] = date.split('-').map(Number);
    const [hours, minutes] = time.split(':').map(Number);

    return new Date(year, month - 1, day, hours, minutes);
}

@Component({
    selector: 'app-concert-editor',
    imports: [
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatCheckboxModule
    ],
    templateUrl: './concert-editor.html',
    styleUrl: './concert-editor.scss'
})
export class ConcertEditor {

    private readonly fb = inject(FormBuilder);
    private readonly dialog = inject(MatDialog);
    private readonly dialogRef = inject(MatDialogRef<ConcertEditor>);
    private readonly concertsStore = inject(ConcertsStore);

    readonly venuesStore = inject(VenuesStore);
    readonly concert = inject<Concert | null>(MAT_DIALOG_DATA);

    readonly saving = signal(false);
    readonly error = signal('');

    readonly form = this.fb.nonNullable.group({
        title: [this.concert?.title ?? '', Validators.required],
        startDate: [
            dateString(this.concert?.startAt),
            Validators.required
        ],
        startTime: [
            timeString(this.concert?.startAt),
            Validators.required
        ],
        endDate: [dateString(this.concert?.endAt)],
        endTime: [timeString(this.concert?.endAt)],
        venueId: [this.concert?.venueId ?? '', Validators.required],
        descriptionNl: [this.concert?.descriptionNl ?? ''],
        descriptionEn: [this.concert?.descriptionEn ?? ''],
        website: [this.concert?.website ?? ''],
        visible: [this.concert?.visible ?? true]
    });

    openVenueEditor() {
        this.dialog.open(VenueEditor, {
            width: '500px',
            maxWidth: '95vw',
            data: null
        }).afterClosed().subscribe((venueId: string | undefined) => {
            if (venueId) {
                this.form.controls.venueId.setValue(venueId);
            }
        });
    }

    async save() {
        if (this.form.invalid || this.saving()) {
            this.form.markAllAsTouched();
            return;
        }

        this.error.set('');

        const values = this.form.getRawValue();

        if (!!values.endDate !== !!values.endTime) {
            this.error.set('Enter both an end date and an end time.');
            return;
        }

        const startAt = parseDateTime(
            values.startDate,
            values.startTime
        );

        const endAt = values.endDate && values.endTime
            ? parseDateTime(values.endDate, values.endTime)
            : undefined;

        if (
            Number.isNaN(startAt.getTime()) ||
            (endAt && Number.isNaN(endAt.getTime()))
        ) {
            this.error.set('Invalid date or time.');
            return;
        }

        if (endAt && endAt < startAt) {
            this.error.set('End time cannot be before start time.');
            return;
        }

        const concert: Omit<Concert, 'id'> = {
            title: values.title.trim(),
            startAt,
            ...(endAt ? { endAt } : {}),
            venueId: values.venueId,
            descriptionNl: values.descriptionNl,
            descriptionEn: values.descriptionEn,
            website: values.website,
            visible: values.visible
        };

        this.saving.set(true);

        try {
            if (this.concert?.id) {
                await this.concertsStore.updateConcert(
                    this.concert.id,
                    concert
                );
            } else {
                await this.concertsStore.addConcert(concert);
            }

            this.dialogRef.close(true);

        } catch (error) {
            console.error('Error saving concert:', error);
            this.error.set('Could not save concert.');
        } finally {
            this.saving.set(false);
        }
    }
}
