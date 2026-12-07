import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../auth/auth.store';

@Component({
    selector: 'app-footer',
    imports: [MatButtonModule, MatTooltipModule, MatIconModule, RouterLink],
    templateUrl: './footer.html',
    styleUrl: './footer.scss',
})
export class Footer {

    readonly erudaEnabled = signal(
        localStorage.getItem('eruda') === 'on'
    );

    readonly router = inject(Router)
    readonly authStore = inject(AuthStore)

    toggleEruda() {
        const enabled = !this.erudaEnabled();
        console.log('eruda')

        if (enabled) {
            localStorage.setItem('eruda', 'on');
        } else {
            localStorage.removeItem('eruda');
        }

        location.reload();
    }
}
