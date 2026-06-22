import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/gallery-page/gallery-page.component').then(
        m => m.GalleryPageComponent
      ),
  },
  {
    path: 'constructor/:presetId',
    loadComponent: () =>
      import('./pages/constructor-page/constructor-page.component').then(
        m => m.ConstructorPageComponent
      ),
  },
  {
    path: 'collection',
    loadComponent: () =>
      import('./pages/collection-page/collection-page.component').then(
        m => m.CollectionPageComponent
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
