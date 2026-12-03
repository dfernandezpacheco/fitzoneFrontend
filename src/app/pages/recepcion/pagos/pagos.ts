import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import {
  RecepcionService,
  CuotaRecepcion,
  ResumenCuotasRecepcion
} from '../../../services/recepcion';

@Component({
  selector: 'app-recepcion-pagos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pagos.html',
  styleUrl: './pagos.css'
})
export class RecepcionPagosComponent implements OnInit {
  usuario = sessionStorage.getItem('usuario') || 'Recepción';
  cuotas: CuotaRecepcion[] = [];
  resumen: ResumenCuotasRecepcion | null = null;

  cargando = true;
  error = '';
  mensaje = '';

  terminoBusqueda = '';
  filtroEstado = 'TODOS';

  paginaActual = 0;
  tamanioPagina = 20;
  totalElementos = 0;
  totalPaginas = 0;

  cuotaProcesandoId: number | null = null;

  private meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  constructor(
    private recepcionService: RecepcionService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  get inicialUsuario(): string {
    return this.usuario.charAt(0).toUpperCase();
  }

  get paginaVisible(): number {
    return this.totalPaginas > 0 ? this.paginaActual + 1 : 0;
  }

  get cuotasFiltradas(): CuotaRecepcion[] {
    const texto = this.terminoBusqueda.trim().toLowerCase();

    return this.cuotas.filter(c => {
      const nombre = `${c.nombreSocio ?? ''} ${c.apellidosSocio ?? ''}`.toLowerCase();
      const coincideTexto = !texto ||
        nombre.includes(texto) ||
        (c.dni ?? '').toLowerCase().includes(texto) ||
        (c.nombrePlan ?? '').toLowerCase().includes(texto);

      const coincideEstado =
        this.filtroEstado === 'TODOS' ||
        c.estado.trim().toUpperCase() === this.filtroEstado;

      return coincideTexto && coincideEstado;
    });
  }

  cargarDatos(): void {
    this.cargando = true;
    this.error = '';

    forkJoin({
      pagina: this.recepcionService.listarCuotas(this.paginaActual, this.tamanioPagina),
      resumen: this.recepcionService.obtenerResumenCuotas()
    }).subscribe({
      next: ({ pagina, resumen }) => {
        this.cuotas = pagina.content;
        this.totalElementos = pagina.totalElements;
        this.totalPaginas = pagina.totalPages;
        this.paginaActual = pagina.number;
        this.resumen = resumen;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudieron cargar las cuotas.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  cambiarFiltro(filtro: string): void {
    this.filtroEstado = filtro;
    this.cdr.markForCheck();
  }

  registrarPago(cuota: CuotaRecepcion): void {
    if (cuota.estado.trim().toUpperCase() !== 'PENDIENTE') return;

    const importe = this.formatearImporte(cuota.importe);
    const confirmado = confirm(
      `¿Confirmas el cobro de ${importe} de ${cuota.nombreSocio} ${cuota.apellidosSocio} (${this.formatearMes(cuota.mes)} ${cuota.anio})?`
    );
    if (!confirmado) return;

    this.cuotaProcesandoId = cuota.id;
    this.error = '';
    this.mensaje = '';

    this.recepcionService.registrarPago(cuota.id).subscribe({
      next: () => {
        this.cuotaProcesandoId = null;
        this.mensaje = `Cobro de ${importe} registrado correctamente.`;
        this.cargarDatos();
      },
      error: (err) => {
        this.cuotaProcesandoId = null;
        this.error = err.error?.detail || err.error?.message || 'No se pudo registrar el cobro.';
        this.cdr.markForCheck();
      }
    });
  }

  paginaAnterior(): void {
    if (this.paginaActual > 0) {
      this.paginaActual--;
      this.cargarDatos();
    }
  }

  paginaSiguiente(): void {
    if (this.paginaActual + 1 < this.totalPaginas) {
      this.paginaActual++;
      this.cargarDatos();
    }
  }

  formatearMes(mes: number): string {
    return this.meses[mes - 1] || 'Desconocido';
  }

  formatearImporte(importe: number): string {
    return `${importe.toFixed(2).replace('.', ',')} €`;
  }

  formatearFechaPago(cuota: CuotaRecepcion): string {
    if (cuota.estado.trim().toUpperCase() !== 'PAGADO') return 'Sin cobrar';
    if (!cuota.fechaPago) return 'Fecha no disponible';
    return new Date(cuota.fechaPago).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
  }

  volverDashboard(): void {
    this.router.navigate(['/recepcion/dashboard']);
  }

  cerrarSesion(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
