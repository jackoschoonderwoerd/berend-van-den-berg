import { patchState, signalStore, withMethods, withState } from '@ngrx/signals'
import { initialDiscograpySlice } from './discography.slice'




export const DiscographyStore = signalStore(
    { providedIn: 'root' },
    withState(initialDiscograpySlice),
)
