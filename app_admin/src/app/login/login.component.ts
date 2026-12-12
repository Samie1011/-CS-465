
import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class Login {

  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  email = '';
  password = '';
  errorMessage = '';
  isSubmitting = false;

  onSubmit(): void {
    if (!this.email.trim() || !this.password || this.isSubmitting) {
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;

    this.auth.login(this.email.trim(), this.password).subscribe({
      next: () => {
        this.password = '';
        this.isSubmitting = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Login failed:', error.status);
        this.errorMessage = 'Unable to sign in. Check your credentials.';
        this.isSubmitting = false;
        this.cdr.markForCheck();
      }
    });
  }
}
