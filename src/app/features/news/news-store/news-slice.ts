interface NewsImage {
    imageUrl: string;
    creator?: string;
    alt?: string;
    subscript?: string;
}

export interface NewsItem {
    date: Date;
    link: string;
    headerNl: string;
    headerEn?: string
    paragraphsNl: string[];
    paragraphsEn?: string[]
    signoff?: string[];
    newsImages?: NewsImage[];


}

export type NewsSlice = {
    readonly newsItems: NewsItem[];


}

// export type PersistedAppStoreSlice = Pick<AppStoreSlice, 'drinkCategories'>

export const initialNewsSlice: NewsSlice = {
    newsItems: [
        {
            date: new Date('September 7, 2025'),
            link: 'https://www.theatermascini.nl/theater/688-vocal-jam',
            headerNl: 'New Vocal Session in Theatercafé Mascini',
            headerEn: '',
            paragraphsNl: [
                'Beste zangers en instrumentalisten,  beste collega’s,',
                "Theatercafé Mascini stelt ons in staat om vanaf a.s. dinsdag 9 september om 20.30 eens per maand een nieuwe zang session 'Vocal Jam Mascini’ te beginnen.",
                'Daar zijn we heel blij mee!',
                'Dus willen we jullie van harte uitnodigen om op die dinsdagen in het najaar 2025 langs te komen en tot een uur of 23.30 met ons te komen zingen en spelen.',
                'Klik op de foto voor de data.',
                'Ons streven is dat iedereen twee songs kan zingen. Dat hangt natuurlijk af van het aantal deelnemers.Je kunt je opgeven d.m.v.een email aan mijn adres, maar dat hoeft niet. Daarin kun je de titels van de songs en de toonsoort aangeven, en eventueel partijen opsturen. We willen benadrukken dat er geen in steen gebeitelde regels gelden.Je kunt ook spontaan langskomen en zomaar een Rock & Roll Blues inzetten.We zullen goed opletten dat iedereen aan de beurt komt.',
                'Kom langs en zing mee op één van de komende dinsdagavonden. Veel plezier alvast en hartelijke groeten,'
            ],
            paragraphsEn: [],
            signoff: ['Berend van den Berg Trio', 'Erik Robaard', 'Joost Kesselaar'],
            newsImages: []
        }



    ],


}
