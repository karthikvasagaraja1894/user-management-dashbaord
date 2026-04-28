import { Routes } from '@angular/router';
import { UserListComponent } from './feature/user/components/user-list/user-list.component';
import { UserFormComponent } from './feature/user/components/user-form/user-form.component';
import { LoginComponent } from './feature/user/components/login/login.component';
import { UnauthorizedComponent } from './shared/components/unauthorized/unauthorized.component';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/role.guard';
import { loginGuard } from './core/guards/login.guard';

export const routes: Routes = [
 
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent,canActivate:[loginGuard] },
  { path: 'unauthorized', component: UnauthorizedComponent },
 
   // ✅ Protected by authGuard (must be logged in)
  { path: 'users', component: UserListComponent, canActivate: [authGuard] },

  // ✅ Protected by authGuard + adminGuard (must be admin)
  { path: 'add-user', component: UserFormComponent, canActivate: [authGuard, adminGuard] },
  { path: 'edit-user/:id', component: UserFormComponent, canActivate: [authGuard, adminGuard] },

  { path: '**', redirectTo: 'login' }
];