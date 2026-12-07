import { Component, inject } from '@angular/core';
import { DiscographyStore } from './discography.store';

@Component({
    selector: 'app-discography',
    imports: [],
    templateUrl: './discography.html',
    styleUrl: './discography.scss',
})
export class Discography {

    discographyStore = inject(DiscographyStore)

}
