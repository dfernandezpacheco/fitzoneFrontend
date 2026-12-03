import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { RecepcionService, RecepcionResumen } from '../../../services/recepcion';

@Component({
  selector: 'app-reception-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class ReceptionDashboardComponent implements OnInit {
  usuario = sessionStorage.getItem('usuario') || 'Recepción';
  resumen: RecepcionResumen | null = null;
  cargando = true;
  error = '';
  busqueda = '';

  constructor(
    private recepcionService: RecepcionService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarResumen();
  }

  get inicialUsuario(): string {
    return this.usuario.charAt(0).toUpperCase();
  }

  get sociosFiltrados() {
    if (!this.resumen) return [];
    const texto = this.busqueda.trim().toLowerCase();

    return this.resumen.sociosRecientes.filter(s => {
      const nombre = `${s.nombre} ${s.apellidos}`.toLowerCase();
      return !texto ||
        nombre.includes(texto) ||
        (s.dni || '').toLowerCase().includes(texto) ||
        (s.email || '').toLowerCase().includes(texto);
    });
  }

  cargarResumen(): void {
    this.cargando = true;
    this.error = '';

    this.recepcionService.obtenerResumen().subscribe({
      next: (datos) => {
        this.resumen = datos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudo cargar el panel de recepción.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return '—';
    return new Date(`${fecha}T00:00:00`).toLocaleDateString('es-ES');
  }

  verSocios(): void {
    this.router.navigate(['/recepcion/socios']);
  }

  verPagos(): void {
    this.router.navigate(['/recepcion/pagos']);
  }

  verTurnos(): void {
    this.router.navigate(['/recepcion/turnos']);
  }

  cerrarSesion(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
