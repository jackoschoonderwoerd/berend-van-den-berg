import { Component, inject, computed } from '@angular/core';
import { NavigationStore } from '../navigation-store/navigation-store';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list'
import { Router, RouterModule } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { UserInterfaceStore } from '../../shared/user-interface-store/user-inerface-store';
import { LanguageSelector } from '../../shared/language-selector/language-selector';


@Component({
    selector: 'app-header',
    imports: [
        MatToolbarModule,
        MatListModule,
        RouterModule,
        MatIconModule,
        MatMenuModule,
        MatButtonModule,
        LanguageSelector,
    ],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {

    readonly uiStore = inject(UserInterfaceStore)
    readonly navigationStore = inject(NavigationStore);
    private readonly router = inject(Router);


    readonly pageTitle = computed(() => {
        return this.navigationStore.currentRoute()
            .split('?')[0]
            .split('#')[0]
            .split('/')
            .filter(Boolean)
            .map(segment => segment.replaceAll('-', ' ').toUpperCase());
    });
}
