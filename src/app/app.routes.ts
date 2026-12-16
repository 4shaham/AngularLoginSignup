import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Signup } from './features/auth/signup/signup';
import { Dashboard } from './features/dashboard/dashboard';
import { authGuard } from './core/guards/auth-guard';
import { loginProtectGuardGuard } from './core/guards/login-protect-guard-guard';

export const routes: Routes = [
    {
        path:"login",
        component:Login,
        canActivate:[loginProtectGuardGuard]
    },
     {
        path:"signup",
        component:Signup,
        canActivate:[loginProtectGuardGuard]
    },
    {
        path:"",
        component:Dashboard,
        canActivate:[authGuard]
    }
];
