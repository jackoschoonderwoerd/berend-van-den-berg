import { effect, inject, Injectable } from '@angular/core';
import { AuthStore } from '../auth/auth.store';

@Injectable({
    providedIn: 'root',
})
export class ErudaService {
    private readonly authStore = inject(AuthStore);
    // private eruda: typeof import('eruda') | undefined;
    private eruda: typeof import('eruda').default | undefined;

    constructor() {
        effect(() => {
            const loggedIn = this.authStore.user();
            const enabled = localStorage.getItem('eruda') === 'on';

            if (loggedIn && enabled) {
                void this.enable();
            } else {
                this.disable();
            }
        });
    }

    private async enable() {
        if (this.eruda) return;

        const eruda = (await import('eruda')).default;

        // Authentication may have changed during import.
        if (!this.authStore.isLoggedIn()) return;

        eruda.init();
        this.eruda = eruda;
    }

    private disable() {
        this.eruda?.destroy();
        this.eruda = undefined;
    }
}
