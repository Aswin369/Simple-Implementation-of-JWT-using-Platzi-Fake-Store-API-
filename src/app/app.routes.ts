import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/login/login.component';

export const routes: Routes = [
    {
        path:'',
        component: HomeComponent,
        canActivate: [authGuard]
    },
    {
        path:'login',
        component:LoginComponent
    }
];
