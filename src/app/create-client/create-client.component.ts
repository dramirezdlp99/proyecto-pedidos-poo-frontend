import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientsService } from '../clients.service';

@Component({
  selector: 'app-create-client',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-client.component.html',
  styleUrl: './create-client.component.css'
})
export class CreateClientComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  error = '';
  successMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly clientsService: ClientsService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      tipoIdentificacion: ['CC', Validators.required],
      numeroIdentificacion: ['', [Validators.required, Validators.pattern(/^\d+$/)]]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';
    this.successMessage = '';

    this.clientsService.createCliente(this.form.value).subscribe({
      next: (cliente) => {
        this.loading = false;
        this.successMessage = `Cliente "${cliente.nombre}" creado exitosamente`;
        setTimeout(() => this.router.navigate(['/']), 2000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Error al crear el cliente. Intenta de nuevo.';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }

  get nombre() { return this.form.get('nombre'); }
  get correo() { return this.form.get('correo'); }
  get tipoIdentificacion() { return this.form.get('tipoIdentificacion'); }
  get numeroIdentificacion() { return this.form.get('numeroIdentificacion'); }
}