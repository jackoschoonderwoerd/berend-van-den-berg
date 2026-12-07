import { inject, Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { NavigationStore } from './navigation-store/navigation-store';
import { filter } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class NavigationTrackingService {
    private router = inject(Router);
    private navigationStore = inject(NavigationStore);

    constructor() {
        this.router.events
            .pipe(
                filter(
                    (event): event is NavigationEnd =>
                        event instanceof NavigationEnd
                )
            )
            .subscribe(event => {
                this.navigationStore.setCurrentRoute(
                    event.urlAfterRedirects
                );
            });
    }
}
