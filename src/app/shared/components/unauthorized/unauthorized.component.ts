import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserActionComponent } from '../button/user-action.component';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [UserActionComponent],
  templateUrl: './unauthorized.component.html',
  styleUrls: ['./unauthorized.component.css']
})
export class UnauthorizedComponent {
  private router = inject(Router);

  goBack(): void {
    this.router.navigate(['/users']);
  }
}