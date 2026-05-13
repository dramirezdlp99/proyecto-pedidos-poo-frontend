import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { LoginCredentials } from '../models/login.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  credentials: LoginCredentials = {
    usuario: '',
    contrasena: '',
    recordarme: false
  };

  errorMessage = '';
  loading = false;
  showPassword = false;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  private async hashSHA256(texto: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(texto);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async onSubmit(): Promise<void> {
    if (!this.credentials.usuario || !this.credentials.contrasena) {
      this.errorMessage = 'Por favor ingresa usuario y contraseña';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const contrasenaCifrada = await this.hashSHA256(this.credentials.contrasena);

    this.authService.login({
      usuario: this.credentials.usuario,
      contrasena: contrasenaCifrada
    }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.status === 401
          ? 'Usuario o contraseña incorrectos'
          : 'Error al conectar con el servidor';
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}