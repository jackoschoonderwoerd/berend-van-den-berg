import { Routes } from '@angular/router';
import { NewHorizons } from './features/new-horizons/new-horizons';

export const routes: Routes = [
    {
        path: '', redirectTo: 'home', pathMatch: 'full'
    },
    {
        path: 'home', loadComponent: () => import('./features/home/home')
            .then(c => c.Home)
    },
    {
        path: 'news', loadComponent: () => import('./features/news/news')
            .then(c => c.News)
    },
    {
        path: 'reviews', loadComponent: () => import('./features/reviews/reviews')
            .then(c => c.Reviews)
    },
    {
        path: 'concerts', loadComponent: () => import('./features/concerts/concerts')
            .then(c => c.Concerts)
    },
    {
        path: 'venues', loadComponent: () => import('./features/venues/venues')
            .then(c => c.Venues)
    },
    {
        path: 'gallery', loadComponent: () => import('./features/gallery/gallery')
            .then(c => c.Gallery)
    },
    {
        path: 'biography', loadComponent: () => import('./features/biography/biography')
            .then(c => c.Biography)
    },

    {
        path: 'discography', loadComponent: () => import('./features/discography/discography')
            .then(c => c.Discography)
    },
    {
        path: 'teacher', loadComponent: () => import('./features/teacher/teacher')
            .then(c => c.Teacher)
    },
    {
        path: 'compositions', loadComponent: () => import('./features/compositions/compositions')
            .then(c => c.Compositions)
    },
    {
        path: 'other-activities', loadComponent: () => import('./features/other-activities/other-activities')
            .then(c => c.OtherActivities)
    },
    {
        path: 'new-horizons', loadComponent: () => import('./features/new-horizons/new-horizons')
            .then(c => c.NewHorizons)
    },
    {
        path: 'bands',
        loadChildren: () =>
            import('./features/bands/band.routes')
                .then(m => m.BAND_ROUTES)
    },
    {
        path: 'theater-muziek',
        loadChildren: () =>
            import('./features/theater-muziek/theater-muziek.routes')
                .then(m => m.THEATER_MUZIEK_ROUTES)
    },
    {
        path: 'login', loadComponent: () => import('./auth/login/login.component')
            .then(c => c.LoginComponent)
    },
    {
        path: '**',
        loadComponent: () => import('./features/not-available/not-available')
            .then(c => c.NotAvailable)
    }
];

