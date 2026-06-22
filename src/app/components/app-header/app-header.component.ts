import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <a routerLink="/" class="logo">cssbg</a>
      <nav class="nav">
        <a
          routerLink="/"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
          class="nav-link"
          aria-label="Gallery page"
        >
          Gallery
        </a>
        <a
          routerLink="/collection"
          routerLinkActive="active"
          class="nav-link"
          aria-label="Collection page"
        >
          Collection
        </a>
      </nav>
    </header>
  `,
  styleUrl: './app-header.component.scss',
})
export class AppHeaderComponent {}
