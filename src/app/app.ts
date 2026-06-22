import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeaderComponent } from './components/app-header/app-header.component';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppHeaderComponent],
  template: `
    <app-header></app-header>
    <main class="main-content" [@routeAnimations]="getRouteState(outlet)">
      <router-outlet #outlet="outlet"></router-outlet>
    </main>
  `,
  styleUrl: './app.scss',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        style({ opacity: 0 }),
        animate('200ms ease-out', style({ opacity: 1 })),
      ]),
    ]),
  ],
})
export class AppComponent {
  getRouteState(outlet: RouterOutlet): string {
    return outlet?.activatedRouteData?.['animation'] ?? 'none';
  }
}
