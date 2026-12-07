import { afterNextRender, Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog'
import { Router } from '@angular/router';
import { NotAvailableDialog } from './not-available-dialog/not-available-dialog';

@Component({
    selector: 'app-not-available',
    imports: [],
    templateUrl: './not-available.html',
    styleUrl: './not-available.scss',
})
export class NotAvailable {
    private readonly matDialog = inject(MatDialog)
    private readonly router = inject(Router)

    constructor() {
        afterNextRender(() => {
            const dialogRef = this.matDialog.open(NotAvailableDialog, {
                width: '400px',
                maxWidth: '90vw'
            });
            // dialogRef.afterClosed().subscribe(() => {
            //     this.router.navigateByUrl('/home');
            // })
        })
    }

}
