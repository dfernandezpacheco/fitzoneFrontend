import { Routes } from '@angular/router';
import { roleGuard } from './guards/role.guard';
import { Landing } from './pages/landing/landing';
import { MembresiaComponent } from './pages/membresia/membresia';
import { ClasesComponent } from './pages/clases/clases';
import { LoginComponent } from './pages/login/login';
import { RegistroComponent } from './pages/registro/registro';
import { SocioDashboardComponent } from './pages/socio/dashboard/dashboard';
import { MiFichaComponent } from './pages/socio/mi-ficha/mi-ficha';
import { ActividadesSocioComponent } from './pages/socio/actividades/actividades';
import { ReservasSocioComponent } from './pages/socio/reservas/reservas';
import { AdminDashboardComponent } from './pages/admin/dashboard/dashboard';
import { AdminPlanesComponent } from './pages/planes/planes';
import { AdminEstadosComponent } from './pages/admin/estados/estados';
import { AdminCuotasComponent } from './pages/admin/cuotas/cuotas';
import { AdminInformesComponent } from './pages/admin/informes/informes';
import { ReceptionDashboardComponent } from './pages/recepcion/dashboard/dashboard';
import { RecepcionSociosComponent } from './pages/recepcion/socios/socios';
import { RecepcionPagosComponent } from './pages/recepcion/pagos/pagos';
import { RecepcionTurnosComponent } from './pages/recepcion/turnos/turnos';
import { ReservasComponent } from './pages/recepcion/reservas/reservas';

export const routes: Routes = [
  // Páginas públicas
  { path: '', redirectTo: 'landing', pathMatch: 'full' },
  { path: 'landing', component: Landing },
  { path: 'clases', component: ClasesComponent },
  { path: 'membresia', component: MembresiaComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },

  // Zona del socio
  { path: 'socio/dashboard', component: SocioDashboardComponent, canActivate: [roleGuard], data: { roles: [3] } },
  { path: 'socio/mi-ficha', component: MiFichaComponent, canActivate: [roleGuard], data: { roles: [3] } },
  { path: 'socio/actividades', component: ActividadesSocioComponent, canActivate: [roleGuard], data: { roles: [3] } },
  { path: 'socio/reservas', component: ReservasSocioComponent, canActivate: [roleGuard], data: { roles: [3] } },

  // Zona administrativa
  { path: 'admin', redirectTo: 'admin/dashboard', pathMatch: 'full' },
  { path: 'admin/dashboard', component: AdminDashboardComponent, canActivate: [roleGuard], data: { roles: [1] } },
  { path: 'admin/planes', component: AdminPlanesComponent, canActivate: [roleGuard], data: { roles: [1] } },
  { path: 'admin/estados', component: AdminEstadosComponent, canActivate: [roleGuard], data: { roles: [1] } },
  { path: 'admin/cuotas', component: AdminCuotasComponent, canActivate: [roleGuard], data: { roles: [1] } },
  { path: 'admin/informes', component: AdminInformesComponent, canActivate: [roleGuard], data: { roles: [1] } },

  // Zona de recepción
  { path: 'recepcion', redirectTo: 'recepcion/dashboard', pathMatch: 'full' },
  { path: 'recepcion/dashboard', component: ReceptionDashboardComponent, canActivate: [roleGuard], data: { roles: [2] } },
  { path: 'recepcion/socios', component: RecepcionSociosComponent, canActivate: [roleGuard], data: { roles: [2] } },
  { path: 'recepcion/pagos', component: RecepcionPagosComponent, canActivate: [roleGuard], data: { roles: [2] } },
  { path: 'recepcion/turnos', component: RecepcionTurnosComponent, canActivate: [roleGuard], data: { roles: [2] } },
  { path: 'recepcion/reservas', component: ReservasComponent, canActivate: [roleGuard], data: { roles: [2] } }
];
