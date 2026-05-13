import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ClientsComponent } from './clients/clients.component';
import { CreateClientComponent } from './create-client/create-client.component';
import { EditClientComponent } from './edit-client/edit-client.component';
import { SinAccesoComponent } from './sin-acceso/sin-acceso.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: ClientsComponent,
    canActivate: [authGuard],
    data: { roles: ['ADMIN'] }
  },
  {
    path: 'clientes/nuevo',
    component: CreateClientComponent,
    canActivate: [authGuard],
    data: { roles: ['ADMIN'] }
  },
  {
    path: 'clientes/editar/:id',
    component: EditClientComponent,
    canActivate: [authGuard],
    data: { roles: ['ADMIN'] }
  },
  { path: 'sin-acceso', component: SinAccesoComponent },
  { path: '**', redirectTo: '' }
];