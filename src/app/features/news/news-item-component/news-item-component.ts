import { Component, inject, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';

import type { NewsItem } from '../news-item.model';
import { UserInterfaceStore } from '../../../shared/user-interface-store/user-inerface-store';
import { LanguageSelector } from '../../../shared/language-selector/language-selector';
import { AuthStore } from '../../../auth/auth.store';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-news-item',
    imports: [DatePipe, LanguageSelector, MatButtonModule],
    templateUrl: './news-item-component.html',
    styleUrl: './news-item-component.scss'
})
export class NewsItemComponent {
    readonly item = input.required<NewsItem>();

    readonly edit = output<NewsItem>();
    readonly delete = output<NewsItem>();

    readonly authStore = inject(AuthStore);
    readonly uiStore = inject(UserInterfaceStore);
}
