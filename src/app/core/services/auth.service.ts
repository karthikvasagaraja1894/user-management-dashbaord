import { Injectable, signal, computed, inject,PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { AuthUser, UserRole } from '../../feature/user/models/AuthUser.model';
import { isPlatformBrowser } from '@angular/common';



@Injectable({ providedIn: 'root' })
export class AuthService {
    
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID); // ✅ detect browser vs server

  // ✅ Signal-based state
  private currentUser = signal<AuthUser | null>(null);

  // ✅ Computed signals
  isLoggedIn = computed(() => this.currentUser() !== null);
  role = computed(() => this.currentUser()?.role ?? null);
  username = computed(() => this.currentUser()?.username ?? '');

  // ✅ Mock credentials (replace with API later)
  private readonly mockUsers = [
    { username: 'admin', password: 'admin123', role: 'admin' as UserRole },
    { username: 'viewer', password: 'viewer123', role: 'viewer' as UserRole }
  ];

  login(username: string, password: string): boolean {
    const match = this.mockUsers.find(
      u => u.username === username && u.password === password
    );

        if (match) {
      const user = { username: match.username, role: match.role };
      this.currentUser.set(user);
      // ✅ Only use localStorage in browser
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('auth_user', JSON.stringify(user));
      }
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('auth_user');
    }
   
    this.router.navigate(['/login']);
  }

  // ✅ Restore session on page refresh
  restoreSession(): void {
    if(isPlatformBrowser(this.platformId)){
         const stored = localStorage.getItem('auth_user');
      if (stored) {
        this.currentUser.set(JSON.parse(stored));
      }
    }
    
  }
}