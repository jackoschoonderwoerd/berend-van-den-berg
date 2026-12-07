import { Routes } from '@angular/router';

export const THEATER_MUZIEK_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./theater-muziek').then(c => c.TheaterMuziek),

        children: [
            {
                path: '',
                redirectTo: 'you-are-the-top',
                pathMatch: 'full'
            },
            {
                path: 'you-are-the-top',
                loadComponent: () =>
                    import('./theater-muziek-pages/you-are-the-top/you-are-the-top')
                        .then(c => c.YouAreTheTop)
            },
            {
                path: 'de-negen-levens',
                loadComponent: () =>
                    import('./theater-muziek-pages/de-negen-levens/de-negen-levens')
                        .then(c => c.DeNegenLevens)
            },
            {
                path: 'twee-futen',
                loadComponent: () =>
                    import('./theater-muziek-pages/twee-futen/twee-futen')
                        .then(c => c.TweeFuten)
            },
            {
                path: 'van-dam-honijk',
                loadComponent: () =>
                    import('./theater-muziek-pages/van-dam-honijk/van-dam-honijk')
                        .then(c => c.VanDamHonijk)
            },
            {
                path: 'school-cabaret',
                loadComponent: () =>
                    import('./theater-muziek-pages/schoolcabaret/schoolcabaret')
                        .then(c => c.Schoolcabaret)
            },
        ]
    }
];
