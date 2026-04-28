import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { UserActionComponent } from '../../../../shared/components/button/user-action.component';
import { ToastComponent } from '../../../../shared/components/toaster-popup/toast.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, UserActionComponent, ToastComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
constructor() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/users']);
    }
  }
  loginForm: FormGroup = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  toastMessage = '';
  showToast = false;

  get username() { return this.loginForm.get('username')!; }
  get password() { return this.loginForm.get('password')!; }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.value;
    const success = this.auth.login(username, password);

    if (success) {
      this.router.navigate(['/users']);
    } else {
      this.toastMessage = 'Invalid username or password!';
      this.showToast = true;
      setTimeout(() => this.showToast = false, 3000);
    }
  }
}