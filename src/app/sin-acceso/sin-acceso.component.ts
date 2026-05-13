import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-sin-acceso',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sin-acceso.component.html',
  styleUrl: './sin-acceso.component.css'
})
export class SinAccesoComponent {

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}