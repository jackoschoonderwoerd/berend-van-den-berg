import { Component, inject } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { NavigationStore } from '../../../navigation/navigation-store/navigation-store';

@Component({
    selector: 'app-not-available-dialog',
    imports: [
        MatDialogModule, 
        MatButtonModule, 
        MatIconModule
    ],
    templateUrl: './not-available-dialog.html',
    styleUrl: './not-available-dialog.scss',
})
export class NotAvailableDialog {
    private router = inject(Router);
    readonly navigationStore = inject(NavigationStore);

    onClose() {
        this.router.navigateByUrl(
            this.navigationStore.previousRoute()
        );
    }
}
