import { Injectable, inject } from '@angular/core';

import {
    Storage,
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from '@angular/fire/storage';

export interface NewsImage {
    imageUrl: string;
    imagePath: string;
}

@Injectable({
    providedIn: 'root'
})
export class NewsImageService {

    private readonly storage = inject(Storage);

    async uploadImage(file: File): Promise<NewsImage> {

        if (!file.type.startsWith('image/')) {
            throw new Error('Please select an image file');
        }

        // Unique filename, avoiding collisions
        const extension = file.name.split('.').pop() ?? 'jpg';
        const filename = `${crypto.randomUUID()}.${extension}`;

        const imagePath = `news-images/${filename}`;
        const imageRef = ref(this.storage, imagePath);

        await uploadBytes(imageRef, file, {
            contentType: file.type
        });

        const imageUrl = await getDownloadURL(imageRef);

        return {
            imageUrl,
            imagePath
        };
    }

    async deleteImage(imagePath: string): Promise<void> {

        if (!imagePath) return;

        const imageRef = ref(this.storage, imagePath);

        await deleteObject(imageRef);
    }

    async replaceImage(
        file: File,
        oldImagePath?: string
    ): Promise<NewsImage> {

        // Upload the new image first
        const newImage = await this.uploadImage(file);

        // Delete the previous image if there was one
        if (oldImagePath) {
            try {
                await this.deleteImage(oldImagePath);
            } catch (error) {
                console.warn(
                    'Old image could not be deleted:',
                    error
                );
            }
        }

        return newImage;
    }
}
