import { Component, inject, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = '';

  login(): void {
    if (!this.email || !this.password) {
      this.error = 'Complete todos los campos';
      return;
    }

    const success = this.authService.login(this.email.trim(), this.password);
    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Credenciales incorrectas';
    }
  }

  quickLogin(role: 'admin' | 'mesero' | 'cliente'): void {
    const credentials: Record<string, { email: string; password: string }> = {
      admin: { email: 'admin@sigr.com', password: 'admin123' },
      mesero: { email: 'mesero@sigr.com', password: 'mesero123' },
      cliente: { email: 'cliente@sigr.com', password: 'cliente123' },
    };

    const creds = credentials[role];
    this.email = creds.email;
    this.password = creds.password;
    this.authService.login(creds.email, creds.password);
    this.router.navigate(['/dashboard']);
  }
}
