import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'register',
    loadChildren: () =>
      import('./pages/register/router').then((m) => m.RegisterRouter),
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./pages/login/router').then((m) => m.LoginRouter),
  },
  {
    path: 'about',
    loadChildren: () =>
      import('./pages/about-us/router').then((m) => m.AboutUsRouter),
  },
];
