import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Cliente } from '../models/cliente.model';
import { ClientsService } from '../clients.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent implements OnInit {

  clientes: Cliente[] = [];
  loading = false;
  error = '';
  mensaje = '';
  busqueda = '';

  constructor(
    private readonly clientsService: ClientsService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.loading = true;
    this.error = '';
    this.clientsService.getClientes().subscribe({
      next: (data) => {
        this.clientes = data;
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('refreshToken');
          this.router.navigate(['/login']);
          return;
        }
        this.error = 'No se pudieron cargar los clientes';
        this.loading = false;
      }
    });
  }

  crearNuevoCliente(): void {
    this.router.navigate(['/clientes/nuevo']);
  }

  editarCliente(id: number): void {
    this.router.navigate(['/clientes/editar', id]);
  }

  eliminarCliente(id: number): void {
  if (!confirm('¿Estás seguro de que deseas eliminar este cliente?')) return;

  this.clientsService.eliminarCliente(id).subscribe({
    next: () => {
      this.mensaje = 'Cliente eliminado con éxito';
      this.error = '';
      this.cargarClientes();
      setTimeout(() => this.mensaje = '', 3000);
    },
    error: (err) => {
      this.error = err.error?.message || 'Error al eliminar el cliente';
      this.mensaje = '';
    }
  });
}

  get clientesFiltrados(): Cliente[] {
    if (!this.busqueda) return this.clientes;
    const term = this.busqueda.toLowerCase();
    return this.clientes.filter(c =>
      c.nombre.toLowerCase().includes(term) ||
      c.correo.toLowerCase().includes(term) ||
      c.numeroIdentificacion.toString().includes(term)
    );
  }
}