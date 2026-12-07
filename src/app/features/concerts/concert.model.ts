

export interface Concert {
    id?: string;
    startAt: Date;
    endAt?: Date;
    title: string;
    venueId: string;
    descriptionNl?: string;
    descriptionEn?: string;
    website?: string;
    visible: boolean;
}
