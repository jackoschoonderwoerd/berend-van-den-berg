import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
    MAT_DIALOG_DATA,
    MatDialogModule,
    MatDialogRef
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { VenuesStore } from '../venues.store';
import { Venue } from '../venue.model';




@Component({
    selector: 'app-venue-editor',
    imports: [
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule
    ],
    templateUrl: './venue-editor.html',
    styleUrl: './venue-editor.scss'
})
export class VenueEditor {

    private readonly fb = inject(FormBuilder);
    private readonly venuesStore = inject(VenuesStore);
    private readonly dialogRef = inject(MatDialogRef<VenueEditor>);

    readonly venue = inject<Venue | null>(MAT_DIALOG_DATA);
    readonly saving = signal(false);
    readonly error = signal('');

    readonly form = this.fb.nonNullable.group({
        name: [this.venue?.name ?? '', Validators.required],
        address: [this.venue?.address ?? '', Validators.required],
        zipcode: [this.venue?.zipcode ?? ''],
        city: [this.venue?.city ?? '', Validators.required],
        country: [this.venue?.country ?? ''],
        phone: [this.venue?.phone ?? ''],
        website: [this.venue?.website ?? '']
    });

    async save() {
        if (this.form.invalid || this.saving()) {
            this.form.markAllAsTouched();
            return;
        }

        this.saving.set(true);
        this.error.set('');

        const values = this.form.getRawValue();

        const venue: Omit<Venue, 'id'> = {
            name: values.name.trim(),
            address: values.address.trim(),
            city: values.city.trim()
        };

        // Don't save empty optional properties.
        if (values.zipcode.trim()) venue.zipcode = values.zipcode.trim();
        if (values.country.trim()) venue.country = values.country.trim();
        if (values.phone.trim()) venue.phone = values.phone.trim();
        if (values.website.trim()) venue.website = values.website.trim();

        try {
            if (this.venue?.id) {
                await this.venuesStore.updateVenue(this.venue.id, {
                    ...venue,
                    zipcode: venue.zipcode ?? '',
                    country: venue.country ?? '',
                    phone: venue.phone ?? '',
                    website: venue.website ?? ''
                });

                this.dialogRef.close(this.venue.id);

            } else {
                const venueId = await this.venuesStore.addVenue(venue);
                this.dialogRef.close(venueId);
            }

        } catch (error) {
            console.error('Error saving venue:', error);
            this.error.set('Could not save venue.');
        } finally {
            this.saving.set(false);
        }
    }
}
