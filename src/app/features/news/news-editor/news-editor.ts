
import {
    AfterViewInit,
    Component,
    ElementRef,
    OnDestroy,
    ViewChild,
    inject,
    signal
} from '@angular/core';

import {
    FormBuilder,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';

import {
    MAT_DIALOG_DATA,
    MatDialogRef,
    MatDialogModule
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';

import { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import { NewsStore } from '../news-store/news-store';
import { NewsImageService } from '../news-image.service';
import { NewsItem } from '../news-item.model';
import { MatIconModule } from '@angular/material/icon';
import { ChangeDetectorRef } from '@angular/core';



@Component({
    selector: 'app-news-editor',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatDialogModule,
        MatButtonModule,
        MatFormFieldModule,
        MatInputModule,
        MatCheckboxModule,
        MatIconModule
    ],
    templateUrl: './news-editor.html',
    styleUrl: './news-editor.scss'
})
export class NewsEditor implements AfterViewInit, OnDestroy {

    private readonly fb = inject(FormBuilder);
    private readonly dialogRef = inject(MatDialogRef<NewsEditor>);
    private readonly newsStore = inject(NewsStore);
    private readonly newsImageService = inject(NewsImageService);
    private readonly cdr = inject(ChangeDetectorRef);

    readonly newsItem = inject<NewsItem | null>(
        MAT_DIALOG_DATA, { optional: true }
    );

    @ViewChild('editorNlElement')
    editorNlElement!: ElementRef<HTMLDivElement>;

    @ViewChild('editorEnElement')
    editorEnElement!: ElementRef<HTMLDivElement>;

    editorNl!: Editor;
    editorEn!: Editor;

    readonly saving = signal(false);
    readonly errorMessage = signal('');
    readonly selectedFile = signal<File | null>(null);
    readonly removeExistingImage = signal(false);

    readonly form = this.fb.nonNullable.group({
        titleNl: [
            this.newsItem?.titleNl ?? '',
            Validators.required
        ],
        titleEn: [
            this.newsItem?.titleEn ?? ''
        ],
        publishedAt: [
            this.formatDate(
                this.newsItem?.publishedAt ?? new Date()
            ),
            Validators.required
        ],
        visible: [this.newsItem?.visible ?? true]
    });

    ngAfterViewInit() {
        this.editorNl = new Editor({
            element: this.editorNlElement.nativeElement,
            extensions: [StarterKit],
            content: this.newsItem?.contentNl ?? ''
        });

        this.editorEn = new Editor({
            element: this.editorEnElement.nativeElement,
            extensions: [StarterKit],
            content: this.newsItem?.contentEn ?? ''
        });
        this.cdr.detectChanges();
    }

    ngOnDestroy() {
        this.editorNl?.destroy();
        this.editorEn?.destroy();
    }

    private formatDate(date: Date): string {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    onFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        if (file) {
            this.selectedFile.set(file);
            this.removeExistingImage.set(false);
        }
    }

    removeImage() {
        this.selectedFile.set(null);
        this.removeExistingImage.set(true);
    }

    async save() {
        if (this.form.invalid || this.saving()) return;

        if (this.editorNl.isEmpty) {
            this.errorMessage.set('Please enter a story.');
            return;
        }

        this.saving.set(true);
        this.errorMessage.set('');

        let newImagePath = '';

        try {
            const values = this.form.getRawValue();

            let imageUrl = this.newsItem?.imageUrl ?? '';
            let imagePath = this.newsItem?.imagePath ?? '';

            const file = this.selectedFile();

            if (file) {
                const uploaded =
                    await this.newsImageService.uploadImage(file);

                imageUrl = uploaded.imageUrl;
                imagePath = uploaded.imagePath;
                newImagePath = uploaded.imagePath;
            } else if (this.removeExistingImage()) {
                imageUrl = '';
                imagePath = '';
            }

            const item: Omit<NewsItem, 'id'> = {
                titleNl: values.titleNl.trim(),
                titleEn: values.titleEn.trim(),
                contentNl: this.editorNl.getHTML(),
                contentEn: this.editorEn.isEmpty
                    ? ''
                    : this.editorEn.getHTML(),
                publishedAt: new Date(
                    `${values.publishedAt}T12:00:00`
                ),
                imageUrl,
                imagePath,
                visible: values.visible
            };

            if (this.newsItem?.id) {
                await this.newsStore.updateNewsItem(
                    this.newsItem.id, item
                );
            } else {
                await this.newsStore.addNewsItem(item);
            }

            // Only delete the previous image after
            // Firestore has saved successfully.
            const oldPath = this.newsItem?.imagePath;

            if (
                oldPath &&
                oldPath !== imagePath &&
                (file || this.removeExistingImage())
            ) {
                try {
                    await this.newsImageService.deleteImage(oldPath);
                } catch (error) {
                    console.warn(
                        'Old image cleanup failed:', error
                    );
                }
            }

            this.dialogRef.close(true);

        } catch (error) {
            console.error('Error saving news:', error);

            // Clean up any new image if Firestore saving failed.
            // If a write result is uncertain, first verify
            // whether the document was actually saved.
            if (newImagePath) {
                console.warn(
                    'Check for an unused uploaded image:',
                    newImagePath
                );
            }

            this.errorMessage.set(
                'Unable to save the news item.'
            );
        } finally {
            this.saving.set(false);
        }
    }

    setLink(editor: Editor) {
        const previousUrl =
            editor.getAttributes('link')['href'] ?? '';

        const url = prompt('Enter URL:', previousUrl);

        if (url === null) return;

        if (!url.trim()) {
            editor.chain()
                .focus()
                .extendMarkRange('link')
                .unsetLink()
                .run();
            return;
        }

        if (!/^https?:\/\//i.test(url.trim())) {
            alert('Please enter a complete URL starting with https://');
            return;
        }

        editor.chain()
            .focus()
            .extendMarkRange('link')
            .setLink({
                href: url.trim(),
                target: '_blank'
            })
            .run();
    }
}
