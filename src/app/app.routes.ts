import { Routes } from '@angular/router';
import { UserListComponent } from './feature/user/components/user-list/user-list.component';
import { UserFormComponent } from './feature/user/components/user-form/user-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
  { path: 'add-user', component: UserFormComponent  },
  {path:'edit-user/:id',component:UserFormComponent }
];