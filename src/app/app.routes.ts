
import { Routes } from '@angular/router';

// Vibely pages
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Profile } from './pages/profile/profile';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { authGuard } from './guards/authguards';

// Events pages
import { Home as ClientHome } from './client/home/home';
import { Events } from './client/events/events';
import { EventDetails } from './client/event-details/event-details';
import { EventWizard } from './event-wizard/event-wizard';

export const routes: Routes = [
  // Authentication
  {
    path: 'login',
    component: Login
  },

  // Vibely user pages
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard]
  },

  // Vibely Admin Dashboard
  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [authGuard]
  },

  // Events pages
  {
    path: 'client',
    component: ClientHome
  },
  {
    path: 'events',
    component: Events
  },
  {
    path: 'events/:id',
    component: EventDetails
  },

  // Event creation
  {
    path: 'admin/events/create',
    component: EventWizard,
    canActivate: [authGuard]
  },

  // Default routes
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
