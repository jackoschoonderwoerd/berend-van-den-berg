

export interface DiscograpyItem {
    imagePath: string;
    subscript: string | null
}

export type DiscographySlice = {
    readonly discographyItems: DiscograpyItem[];


}



export const initialDiscograpySlice: DiscographySlice = {
    discographyItems: [
        {
            imagePath: 'discography/new-horizons.webp',
            subscript: 'Nieuwe cd! Trio met Erik Robaard (bas) en Joost Kesselaar (drums)'
        },
        {
            imagePath: 'discography/bugle-call.webp',
            subscript: null
        },
        {
            imagePath: 'discography/collected-songs.webp',
            subscript: null
        },
        {
            imagePath: 'discography/do-not-cry-baby.webp',
            subscript: null
        },
        {
            imagePath: 'discography/eclipse.webp',
            subscript: null
        },
        {
            imagePath: 'discography/ella.webp',
            subscript: null
        },
        {
            imagePath: 'discography/emotions.webp',
            subscript: null
        },
        {
            imagePath: 'discography/for-maxim.webp',
            subscript: null
        },
        {
            imagePath: 'discography/hans-braber-trio.webp',
            subscript: null
        },
        {
            imagePath: 'discography/hein-de-jong.webp',
            subscript: null
        },
        {
            imagePath: 'discography/houdinis.webp',
            subscript: null
        },
        {
            imagePath: 'discography/in-the-wee-small-hours.webp',
            subscript: null
        },
        {
            imagePath: 'discography/jackpot.webp',
            subscript: null
        },
        {
            imagePath: 'discography/my-choice.webp',
            subscript: null
        },
        {
            imagePath: 'discography/out-of-the-blue.webp',
            subscript: null
        },
        {
            imagePath: 'discography/soesja-sings-citroen.webp',
            subscript: null
        },
        {
            imagePath: 'discography/song-for-ma.webp',
            subscript: null
        },
        {
            imagePath: 'discography/stolen-moments.webp',
            subscript: null
        },
        {
            imagePath: 'discography/the-hollywood-saxophone-project.webp',
            subscript: null
        },

    ],


}
