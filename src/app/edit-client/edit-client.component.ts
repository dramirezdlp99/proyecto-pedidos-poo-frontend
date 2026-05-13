import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientsService } from '../clients.service';

@Component({
  selector: 'app-edit-client',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-client.component.html',
  styleUrl: './edit-client.component.css'
})
export class EditClientComponent implements OnInit {
  form!: FormGroup;
  clientId: number | null = null;
  loading = false;
  loadingClient = false;
  error = '';
  successMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly clientsService: ClientsService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      tipoIdentificacion: ['CC', Validators.required],
      numeroIdentificacion: ['', [Validators.required, Validators.pattern(/^\d+$/)]]
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    const parsedId = Number(idParam);

    if (!idParam || Number.isNaN(parsedId)) {
      this.error = 'El ID del cliente no es válido.';
      return;
    }

    this.clientId = parsedId;
    this.loadClient(parsedId);
  }

  private loadClient(id: number): void {
    this.loadingClient = true;
    this.error = '';

    this.clientsService.getClienteById(id).subscribe({
      next: (cliente) => {
        this.form.patchValue({
          nombre: cliente.nombre,
          correo: cliente.correo,
          tipoIdentificacion: cliente.tipoIdentificacion,
          numeroIdentificacion: cliente.numeroIdentificacion
        });
        this.loadingClient = false;
      },
      error: () => {
        this.loadingClient = false;
        this.error = 'No se pudo cargar la información del cliente.';
      }
    });
  }

  onSubmit(): void {
    if (!this.clientId || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';
    this.successMessage = '';

    this.clientsService.updateCliente(this.clientId, this.form.value).subscribe({
      next: (cliente) => {
        this.loading = false;
        this.successMessage = `Cliente "${cliente.nombre}" actualizado exitosamente`;
        setTimeout(() => this.router.navigate(['/']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Error al actualizar. Intenta de nuevo.';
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