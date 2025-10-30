import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { App } from './app';
import { Home } from './pages/home/home';
import { HomeAdmin } from './pages/admin/home-admin/home-admin';
import { TrekAdmin } from './pages/admin/trek-admin/trek-admin';
import { BookingAdmin } from './pages/admin/booking-admin/booking-admin';
import { TrekDetails } from './pages/trek-details/trek-details';
import { Booking } from './pages/booking/booking';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home },
  {path: 'trek-details/:id', component: TrekDetails},
  {path:'booking/:id', component: Booking},
  
  { path: 'homeadmin', component: HomeAdmin, 
    children:[
          {path:'trekadmin',component:TrekAdmin},
          {path:'bookingadmin',component:BookingAdmin},
          { path: '', redirectTo: 'treks', pathMatch: 'full' }
    ]
  },
  
];
