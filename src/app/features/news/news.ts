import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { NewsStore } from './news-store/news-store';
import { NewsImageService } from './news-image.service';
import { NewsEditor } from './news-editor/news-editor';
import { NewsItemComponent } from './news-item-component/news-item-component';

import type { NewsItem } from './news-item.model';
import { AuthStore } from '../../auth/auth.store';
import { MatButtonModule } from '@angular/material/button';
import { UserInterfaceStore } from '../../shared/user-interface-store/user-inerface-store';

// Import your existing AuthStore here.

@Component({
    selector: 'app-news',
    imports: [NewsItemComponent, MatButtonModule],
    templateUrl: './news.html',
    styleUrl: './news.scss'
})
export class News {

    readonly newsStore = inject(NewsStore);
    readonly authStore = inject(AuthStore);
    readonly uiStore = inject(UserInterfaceStore)

    private readonly dialog = inject(MatDialog);
    private readonly newsImageService = inject(NewsImageService);

    addNewsItem() {
        this.dialog.open(NewsEditor, {
            width: '750px',
            maxWidth: '95vw',
            maxHeight: '90vh',
            data: null
        });
    }

    editNewsItem(item: NewsItem) {
        this.dialog.open(NewsEditor, {
            width: '750px',
            maxWidth: '95vw',
            maxHeight: '90vh',
            data: item
        });
    }

    async deleteNewsItem(item: NewsItem) {
        if (!item.id) return;

        const title = this.uiStore.activeLanguage() === 'nl'
            ? (item.titleNl || item.titleEn)
            : (item.titleEn || item.titleNl);

        if (!confirm(`Delete "${title}"?`)) return;
        try {
            await this.newsStore.deleteNewsItem(item.id);

            if (item.imagePath) {
                try {
                    await this.newsImageService.deleteImage(
                        item.imagePath
                    );
                } catch (error) {
                    console.warn(
                        'Image cleanup failed:', error
                    );
                }
            }

        } catch (error) {
            console.error('Error deleting news item:', error);
        }
    }


}
