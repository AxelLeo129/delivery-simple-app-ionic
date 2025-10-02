import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then( m => m.HomePage)
  },  {
    path: 'condicitions',
    loadComponent: () => import('./pages/condicitions/condicitions.page').then( m => m.CondicitionsPage)
  },
  {
    path: 'contacts',
    loadComponent: () => import('./pages/contacts/contacts.page').then( m => m.ContactsPage)
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/privacy/privacy.page').then( m => m.PrivacyPage)
  },
  {
    path: 'us',
    loadComponent: () => import('./pages/us/us.page').then( m => m.UsPage)
  },
  {
    path: 'form',
    loadComponent: () => import('./pages/form/form.page').then( m => m.FormPage)
  },

];
