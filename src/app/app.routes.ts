import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () =>
      import('./pages/auth-page/auth-page').then((c) => c.AuthPage),
  },

  {
    path: '',
    loadComponent: () =>
      import('./components/layout/layout').then((c) => c.Layout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home-page/home-page').then((c) => c.HomePage),
      },
      {
        path: 'my-profile',
        loadComponent: () =>
          import('./pages/profile-page/profile-page').then(
            (c) => c.ProfilePage,
          ),
      },
      {
        path: 'create-new-ad',
        loadComponent: () =>
          import('./pages/create-ad-page/create-ad-page').then(
            (c) => c.CreateAdPage,
          ),
      },
      {
        path: 'card',
        loadComponent: () =>
          import('./pages/ad-details-page/ad-details-page').then(
            (c) => c.AdDetailsPage,
          ),
      },
    ],
  },

  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found-page/not-found-page').then(
        (c) => c.NotFoundPage,
      ),
  },
];
