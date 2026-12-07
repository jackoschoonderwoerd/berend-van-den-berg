import { Component, ElementRef, inject, OnInit, Signal, signal, viewChild, DestroyRef } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Header } from './navigation/header/header';
import { Footer } from './navigation/footer/footer';
import { Sidenav } from './navigation/sidenav/sidenav';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavigationStore } from './navigation/navigation-store/navigation-store';
import { filter } from 'rxjs';
import { MatSidenavContent } from '@angular/material/sidenav';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UpdateService } from './services/update.service';
import { NavigationTrackingService } from './navigation/navigation-tracking-service';
import { ErudaService } from './services/eruda-service';


@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        Header,
        Footer,
        MatSidenavModule,
        Sidenav,

    ],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})
export class App {
    protected readonly title = signal('berend-van-den-berg');

    readonly navigationStore = inject(NavigationStore)

    readonly headerHidden = signal(false);

    private lastScrollTop = 0;

    private router = inject(Router);

    readonly sidenavContent = viewChild(MatSidenavContent);

    private scrollTimeout?: ReturnType<typeof setTimeout>;

    private readonly destroyRef = inject(DestroyRef);

    private navigationTracking = inject(NavigationTrackingService);

    private readonly erudaService = inject(ErudaService);

    main = viewChild<ElementRef<HTMLElement>>('main');

    constructor() {
        inject(UpdateService);
        this.router.events
            .pipe(
                filter(event => event instanceof NavigationEnd),
                takeUntilDestroyed()
            )
            .subscribe(() => {
                this.sidenavContent()?.getElementRef()
                    .nativeElement.scrollTo({
                        top: 0,
                        behavior: 'instant'
                    });

                this.headerHidden.set(false);
                this.lastScrollTop = 0;
            });
        this.destroyRef.onDestroy(() => {
            clearTimeout(this.scrollTimeout);
        });
    }

    onScroll(event: Event) {
        const element = event.target as HTMLElement;
        const currentScrollTop = element.scrollTop;

        // Reset the timer whenever scrolling occurs
        clearTimeout(this.scrollTimeout);

        this.scrollTimeout = setTimeout(() => {

            this.headerHidden.set(false);

        }, 2000);

        // Ignore tiny movements
        if (Math.abs(currentScrollTop - this.lastScrollTop) < 5) {
            return;
        }

        // Hide when scrolling down, show when scrolling up
        this.headerHidden.set(
            currentScrollTop > this.lastScrollTop &&
            currentScrollTop > 80
        );



        this.lastScrollTop = currentScrollTop;
    }




}
