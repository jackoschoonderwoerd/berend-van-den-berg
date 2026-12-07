import { Component, inject } from '@angular/core';
import { GalleryStore } from './gallery-store/gallery-store';
import {

    AfterViewInit,
    OnDestroy,
    ElementRef,
    viewChild
} from '@angular/core';

import PhotoSwipeLightbox from 'photoswipe/lightbox';
import { GalleryImage } from './gallery-store/gallery-slice';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-gallery',
    imports: [MatIconModule],
    templateUrl: './gallery.html',
    styleUrl: './gallery.scss',
})
export class Gallery implements OnDestroy {
    galleryStore = inject(GalleryStore)

    readonly gallery = viewChild.required<ElementRef<HTMLElement>>('gallery');

    private lightbox?: PhotoSwipeLightbox;

    constructor() {
        this.lightbox = new PhotoSwipeLightbox({
            dataSource: this.galleryStore.galleryImages().map(image => ({
                src: image.src,
                width: image.width,
                height: image.height,
                alt: image.alt
            })),

            pswpModule: () => import('photoswipe'),

            padding: {
                top: 16,
                bottom: 16,
                left: 16,
                right: 16
            },

            initialZoomLevel: (zoom) => {
                const minimumWidth = 700;

                const imageWidth = zoom.elementSize?.x ?? 1;
                const imageHeight = zoom.elementSize?.y ?? 1;

                const availableWidth = zoom.panAreaSize?.x ?? imageWidth;
                const availableHeight = zoom.panAreaSize?.y ?? imageHeight;

                const availableFit = Math.min(
                    availableWidth / imageWidth,
                    availableHeight / imageHeight
                );

                return Math.min(
                    availableFit,
                    Math.max(zoom.fit, minimumWidth / imageWidth)
                );
            }
            // initialZoomLevel: (zoom) => {
            //     const minimumWidth = 700;

            //     return Math.min(
            //         zoom.fit,
            //         Math.max(1, minimumWidth / zoom.elementSize.x)
            //     );
            // }
        });

        this.lightbox.init();
    }

    // constructor() {
    //     this.lightbox = new PhotoSwipeLightbox({
    //         dataSource: this.galleryStore.galleryImages().map(image => ({
    //             src: image.src,
    //             width: image.width,
    //             height: image.height,
    //             alt: image.alt
    //         })),
    //         pswpModule: () => import('photoswipe')
    //     });

    //     this.lightbox.init();
    // }

    openGallery() {
        this.lightbox?.loadAndOpen(0);
    }

    ngOnDestroy() {
        this.lightbox?.destroy();
    }


}
