import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';

import type { NewsItem } from '../news-item.model';
import { UserInterfaceStore } from '../../../shared/user-interface-store/user-inerface-store';
import { LanguageSelector } from '../../../shared/language-selector/language-selector';

@Component({
    selector: 'app-news-item',
    imports: [DatePipe, LanguageSelector],
    templateUrl: './news-item-component.html',
    styleUrl: './news-item-component.scss'
})
export class NewsItemComponent {
    readonly item = input.required<NewsItem>();

    readonly uiStore = inject(UserInterfaceStore)
}
