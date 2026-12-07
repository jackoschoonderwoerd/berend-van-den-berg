import { Component, inject } from '@angular/core';
import { UserInterfaceStore } from '../../shared/user-interface-store/user-inerface-store';
import { RouterOutlet } from '@angular/router';
import { TheaterMuziekNavigation } from './theater-muziek-navigation/theater-muziek-navigation';

@Component({
    selector: 'app-theater-muziek',
    imports: [RouterOutlet, TheaterMuziekNavigation],
    templateUrl: './theater-muziek.html',
    styleUrl: './theater-muziek.scss',
})
export class TheaterMuziek {
    uiStore = inject(UserInterfaceStore)
}
