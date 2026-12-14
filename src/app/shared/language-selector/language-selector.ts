import { Component, inject } from '@angular/core';
import { UserInterfaceStore } from '../user-interface-store/user-inerface-store';

@Component({
    selector: 'app-language-selector',
    imports: [],
    templateUrl: './language-selector.html',
    styleUrl: './language-selector.scss',
})
export class LanguageSelector {

    readonly uiStore = inject(UserInterfaceStore)

    setLanguage(language: 'nl' | 'en') {
        this.uiStore.setLanguage(language);
    }
}
