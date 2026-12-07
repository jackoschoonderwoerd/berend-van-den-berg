import { Component, inject } from '@angular/core';
import { NavigationStore } from '../../../navigation/navigation-store/navigation-store';
import { RouterLink, RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';

@Component({
    selector: 'app-theater-muziek-navigation',
    imports: [RouterModule, MatListModule],
    templateUrl: './theater-muziek-navigation.html',
    styleUrl: './theater-muziek-navigation.scss',
})
export class TheaterMuziekNavigation {
    navigationStore = inject(NavigationStore)

    breakNameOnComma(bandName: string) {
        if (!bandName.includes(',')) {
            return bandName
        }
        else {
            const namesArray = bandName.split(',')
            console.log(namesArray);
            return ''
        }
    }
}
