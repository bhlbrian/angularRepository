import { Routes } from '@angular/router';
import { LoginComponent } from './auth/pages/login.component';
import { RegisterComponent } from './registerUser/pages/register.component';
import { MenuPage } from './home/pages/menu-page/menu-page';
import { EventosPage } from './home/pages/eventos-page/eventos-page';

export const routes: Routes = [
	{ path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'home',
    component: MenuPage,
    children: [
      { path: 'eventos', component: EventosPage },
    ]
  },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{ path: '**', redirectTo: 'login' }
];
