import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth.guard';
import { Crm } from './crm/crm';
import { Login } from './login/login';

export const routes: Routes = [
  { path: '', component: Crm, canActivate: [authGuard] },
  { path: 'login', component: Login, canActivate: [guestGuard] },
  { path: '**', redirectTo: '' },
];
