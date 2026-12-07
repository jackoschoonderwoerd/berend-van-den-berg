import { Routes } from '@angular/router';

export const BAND_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./bands').then(c => c.Bands),

        children: [
            {
                path: '',
                redirectTo: 'the-octet',
                pathMatch: 'full'
            },
            {
                path: 'the-octet',
                loadComponent: () =>
                    import('./band-pages/the-octet/the-octet')
                        .then(c => c.TheOctet)
            },
            {
                path: 'trio-njq',
                loadComponent: () =>
                    import('./band-pages/trio-njq/trio-njq')
                        .then(c => c.TrioNjq)
            },
            {
                path: 'astrid-seriese',
                loadComponent: () =>
                    import('./band-pages/astrid-seriese/astrid-seriese')
                        .then(c => c.AstridSeriese)
            },
            {
                path: 'soesja-citroen',
                loadComponent: () =>
                    import('./band-pages/soesja-citroen/soesja-citroen')
                        .then(c => c.SoesjaCitroen)
            },
            {
                path: 'mathilde-santing',
                loadComponent: () =>
                    import('./band-pages/mathilde-santing/mathilde-santing')
                        .then(c => c.MathildeSanting)
            },
            {
                path: 'hans-mantel',
                loadComponent: () =>
                    import('./band-pages/hans-mantel/hans-mantel')
                        .then(c => c.HansMantel)
            },
            {
                path: 'daams-andersen',
                loadComponent: () =>
                    import('./band-pages/daams-andersen/daams-andersen')
                        .then(c => c.DaamsAndersen)
            },
            {
                path: 'grasso-burton',
                loadComponent: () =>
                    import('./band-pages/grasso-burton/grasso-burton')
                        .then(c => c.GrassoBurton)
            },
            {
                path: 'ellen-helmus',
                loadComponent: () =>
                    import('./band-pages/ellen-helmus/ellen-helmus')
                        .then(c => c.EllenHelmus)
            },
            {
                path: 'chris-jellyfish',
                loadComponent: () =>
                    import('./band-pages/chris-jellyfish/chris-jellyfish')
                        .then(c => c.ChrisJellyfish)
            },
            {
                path: 'rene-van-beeck',
                loadComponent: () =>
                    import('./band-pages/rene-van-beeck/rene-van-beeck')
                        .then(c => c.ReneVanBeeck)
            },
            {
                path: 'braber-de-jong',
                loadComponent: () =>
                    import('./band-pages/braber-de-jong/braber-de-jong')
                        .then(c => c.BraberDeJong)
            },

        ]
    }
];
