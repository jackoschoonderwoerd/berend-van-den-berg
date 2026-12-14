export interface NewsItem {
    id?: string;
    publishedAt: Date;

    titleNl: string;
    titleEn: string;

    contentNl: string;
    contentEn: string;

    imageUrl?: string;
    imagePath?: string;
    visible: boolean;
}
