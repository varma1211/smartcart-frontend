import { Routes } from '@angular/router';
import { Login } from './features/public/login/login';
import { Register } from './features/public/register/register';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'register', component: Register }
];