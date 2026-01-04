import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { delay, of, tap } from 'rxjs';

export interface User {
  id: string;
  email: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Signal state
  private _currentUser = signal<User | null>(null);
  private _isLoading = signal<boolean>(false);

  // Computed values
  currentUser = this._currentUser.asReadonly();
  isLoading = this._isLoading.asReadonly();
  isAuthenticated = computed(() => !!this._currentUser());

  constructor(private router: Router) {
    // Check local storage for persisted session (mock)
    const storedUser = localStorage.getItem('mock_user');
    if (storedUser) {
      this._currentUser.set(JSON.parse(storedUser));
    }
  }

  login(email: string, password: string) {
    this._isLoading.set(true);
    // Mock API call
    return of({ id: '1', email, name: 'Test User' }).pipe(
      delay(1500), // Simulate network delay
      tap(user => {
        this._currentUser.set(user);
        this._isLoading.set(false);
        localStorage.setItem('mock_user', JSON.stringify(user));
        this.router.navigate(['/dashboard']);
      })
    );
  }

  register(email: string, password: string, name: string) {
    this._isLoading.set(true);
    return of({ id: '2', email, name }).pipe(
      delay(1500),
      tap(user => {
        this._currentUser.set(user);
        this._isLoading.set(false);
        localStorage.setItem('mock_user', JSON.stringify(user));
        this.router.navigate(['/dashboard']);
      })
    );
  }

  logout() {
    this._currentUser.set(null);
    localStorage.removeItem('mock_user');
    this.router.navigate(['/login']);
  }
}
