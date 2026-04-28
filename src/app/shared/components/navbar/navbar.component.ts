import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserActionComponent } from '../button/user-action.component';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, UserActionComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  auth = inject(AuthService);

  logout(): void {
    this.auth.logout();
  }
}