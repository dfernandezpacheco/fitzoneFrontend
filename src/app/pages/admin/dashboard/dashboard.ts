import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AdminResumen, AdminService } from '../../../services/admin';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class AdminDashboardComponent implements OnInit {
  usuario = sessionStorage.getItem('usuario') || 'Administrador';
  resumen: AdminResumen | null = null;
  cargandoResumen = true;
  errorResumen = '';

  constructor(
    private adminService: AdminService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarResumen();
  }

  get inicialUsuario(): string {
    return this.usuario.charAt(0).toUpperCase();
  }

  get ingresosMesFormateados(): string {
    if (!this.resumen) return '—';
    return `${this.resumen.ingresosMes.toFixed(2).replace('.', ',')} €`;
  }

  cargarResumen(): void {
    this.cargandoResumen = true;
    this.errorResumen = '';

    this.adminService.obtenerResumen().subscribe({
      next: (datos) => {
        this.resumen = datos;
        this.cargandoResumen = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorResumen = 'No se pudieron cargar los datos del administrador.';
        this.cargandoResumen = false;
        this.cdr.markForCheck();
      }
    });
  }

  cerrarSesion(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
