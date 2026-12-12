
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private tokenKey = 'travlr_admin_token';

  isLoggedIn = signal(
    !!sessionStorage.getItem(this.tokenKey)
  );

  login(email: string, password: string) {
    return this.http.post<{ token: string }>(
      'http://localhost:3000/api/login',
      { email, password }
    ).pipe(
      tap((response) => {
        sessionStorage.setItem(
          this.tokenKey,
          response.token
        );

        this.isLoggedIn.set(true);
      })
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  logout(): void {
    sessionStorage.removeItem(this.tokenKey);
    this.isLoggedIn.set(false);
  }
}
