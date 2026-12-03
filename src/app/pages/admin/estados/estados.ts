import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AdminService, SocioAdmin } from '../../../services/admin';

@Component({
  selector: 'app-admin-estados',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './estados.html',
  styleUrl: './estados.css'
})
export class AdminEstadosComponent implements OnInit {
  usuario = sessionStorage.getItem('usuario') || 'Administrador';
  socios: SocioAdmin[] = [];

  cargando = true;
  error = '';
  mensaje = '';

  terminoBusqueda = '';
  filtroEstado = 'TODOS';
  socioProcesandoId: number | null = null;

  constructor(
    private adminService: AdminService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarSocios();
  }

  get inicialUsuario(): string {
    return this.usuario.charAt(0).toUpperCase();
  }

  get totalSocios(): number {
    return this.socios.length;
  }

  get totalActivos(): number {
    return this.socios.filter(s => s.activo).length;
  }

  get totalSuspendidos(): number {
    return this.socios.filter(s => !s.activo).length;
  }

  get sociosFiltrados(): SocioAdmin[] {
    const texto = this.terminoBusqueda.trim().toLowerCase();

    return this.socios.filter(s => {
      const coincideTexto = !texto ||
        `${s.nombre} ${s.apellidos}`.toLowerCase().includes(texto) ||
        (s.dni || '').toLowerCase().includes(texto) ||
        (s.email || '').toLowerCase().includes(texto) ||
        (s.matricula || '').toLowerCase().includes(texto);

      const coincideEstado =
        this.filtroEstado === 'TODOS' ||
        (this.filtroEstado === 'ACTIVOS' && s.activo) ||
        (this.filtroEstado === 'SUSPENDIDOS' && !s.activo);

      return coincideTexto && coincideEstado;
    });
  }

  cargarSocios(): void {
    this.cargando = true;
    this.error = '';

    this.adminService.listarSocios(0, 100).subscribe({
      next: (res) => {
        this.socios = res.content;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudo cargar el listado de socios.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  cambiarFiltro(filtro: string): void {
    this.filtroEstado = filtro;
    this.cdr.markForCheck();
  }

  cambiarEstado(socio: SocioAdmin): void {
    const nuevoEstado = !socio.activo;
    const textoAccion = nuevoEstado ? 'reactivar' : 'suspender';

    if (!confirm(`¿Seguro que deseas ${textoAccion} a ${socio.nombre} ${socio.apellidos}?`)) {
      return;
    }

    this.socioProcesandoId = socio.id;
    this.mensaje = '';
    this.error = '';

    this.adminService.cambiarEstadoSocio(socio.id, nuevoEstado).subscribe({
      next: (actualizado) => {
        this.socios = this.socios.map(s => s.id === actualizado.id ? actualizado : s);
        this.mensaje = nuevoEstado ? 'Socio reactivado correctamente.' : 'Socio suspendido correctamente.';
        this.socioProcesandoId = null;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err.error?.message || 'No se pudo modificar el estado del socio.';
        this.socioProcesandoId = null;
        this.cdr.markForCheck();
      }
    });
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return '—';
    return new Date(`${fecha}T00:00:00`).toLocaleDateString('es-ES');
  }

  volverDashboard(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  cerrarSesion(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
