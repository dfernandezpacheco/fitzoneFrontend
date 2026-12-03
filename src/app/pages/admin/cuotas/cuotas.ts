import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AdminService, CuotaAdmin, AdminResumen } from '../../../services/admin';

@Component({
  selector: 'app-admin-cuotas',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cuotas.html',
  styleUrl: './cuotas.css'
})
export class AdminCuotasComponent implements OnInit {
  usuario = sessionStorage.getItem('usuario') || 'Administrador';
  cuotas: CuotaAdmin[] = [];
  resumen: AdminResumen | null = null;

  cargando = true;
  error = '';
  terminoBusqueda = '';
  filtroEstado = 'TODOS';

  paginaActual = 0;
  tamanioPagina = 20;
  totalElementos = 0;
  totalPaginas = 0;

  private meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  constructor(
    private adminService: AdminService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarCuotas();
  }

  get inicialUsuario(): string {
    return this.usuario.charAt(0).toUpperCase();
  }

  get totalPendientes(): number {
    return this.resumen?.cuotasPendientes ?? 0;
  }

  get ingresosMes(): string {
    if (!this.resumen) return '—';
    return `${this.resumen.ingresosMes.toFixed(2).replace('.', ',')} €`;
  }

  get paginaVisible(): number {
    return this.totalPaginas > 0 ? this.paginaActual + 1 : 0;
  }

  get cuotasFiltradas(): CuotaAdmin[] {
    const texto = this.terminoBusqueda.trim().toLowerCase();

    return this.cuotas.filter(c => {
      const coincideTexto = !texto ||
        `${c.nombreSocio} ${c.apellidosSocio}`.toLowerCase().includes(texto) ||
        (c.dni || '').toLowerCase().includes(texto) ||
        (c.nombrePlan || '').toLowerCase().includes(texto);

      const estado = c.estado.trim().toUpperCase();
      const coincideEstado = this.filtroEstado === 'TODOS' || estado === this.filtroEstado;

      return coincideTexto && coincideEstado;
    });
  }

  cargarCuotas(): void {
    this.cargando = true;
    this.error = '';

    forkJoin({
      pagina: this.adminService.listarCuotas(this.paginaActual, this.tamanioPagina),
      resumen: this.adminService.obtenerResumen()
    }).subscribe({
      next: ({ pagina, resumen }) => {
        this.cuotas = pagina.content;
        this.totalElementos = pagina.totalElements;
        this.totalPaginas = pagina.totalPages;
        this.resumen = resumen;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudieron cargar las cuotas. Comprueba la conexión con el servidor.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  cambiarFiltro(filtro: string): void {
    this.filtroEstado = filtro;
    this.cdr.markForCheck();
  }

  paginaAnterior(): void {
    if (this.paginaActual > 0) {
      this.paginaActual--;
      this.cargarCuotas();
    }
  }

  paginaSiguiente(): void {
    if (this.paginaActual + 1 < this.totalPaginas) {
      this.paginaActual++;
      this.cargarCuotas();
    }
  }

  formatearMes(mes: number): string {
    return this.meses[mes - 1] || 'Desconocido';
  }

  formatearImporte(importe: number): string {
    return `${importe.toFixed(2).replace('.', ',')} €`;
  }

  formatearFechaPago(fecha: string | null): string {
    if (!fecha) return 'Sin pagar';
    return new Date(fecha).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
  }

  volverDashboard(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  cerrarSesion(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
