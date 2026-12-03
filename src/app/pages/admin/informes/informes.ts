import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AdminService, InformeAdmin } from '../../../services/admin';

@Component({
  selector: 'app-admin-informes',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './informes.html',
  styleUrl: './informes.css'
})
export class AdminInformesComponent implements OnInit {
  usuario = sessionStorage.getItem('usuario') || 'Administrador';
  anioSeleccionado = new Date().getFullYear();
  aniosDisponibles: number[] = [];
  informe: InformeAdmin | null = null;

  cargando = true;
  error = '';

  meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  constructor(
    private adminService: AdminService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    for (let a = this.anioSeleccionado; a >= 2020; a--) {
      this.aniosDisponibles.push(a);
    }
  }

  ngOnInit(): void {
    this.cargarInforme();
  }

  get inicialUsuario(): string {
    return this.usuario.charAt(0).toUpperCase();
  }

  get ingresosAnuales(): string {
    if (!this.informe) return '—';
    return this.formatearEuro(this.informe.ingresosAnio);
  }

  get totalCuotas(): number {
    return this.informe?.totalCuotas ?? 0;
  }

  get porcentajePagadas(): number {
    if (!this.informe || this.informe.totalCuotas === 0) return 0;
    return Math.round((this.informe.cuotasPagadas / this.informe.totalCuotas) * 100);
  }

  get porcentajePendientes(): number {
    if (!this.informe || this.informe.totalCuotas === 0) return 0;
    return Math.round((this.informe.cuotasPendientes / this.informe.totalCuotas) * 100);
  }

  get porcentajeCanceladas(): number {
    if (!this.informe || this.informe.totalCuotas === 0) return 0;
    return Math.round((this.informe.cuotasCanceladas / this.informe.totalCuotas) * 100);
  }

  get maximoIngresosMensuales(): number {
    if (!this.informe) return 0;
    return Math.max(...this.informe.ingresosMensuales.map(m => m.ingresos), 0);
  }

  get maximoAltasMensuales(): number {
    if (!this.informe) return 0;
    return Math.max(...this.informe.altasMensuales.map(m => m.altas), 0);
  }

  cargarInforme(): void {
    this.cargando = true;
    this.error = '';

    this.adminService.obtenerInforme(this.anioSeleccionado).subscribe({
      next: (datos) => {
        this.informe = datos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudo cargar el informe. Comprueba la conexión con el servidor.';
        this.informe = null;
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  cambiarAnio(event: Event): void {
    const anio = Number((event.target as HTMLSelectElement).value);
    if (anio >= 2000) {
      this.anioSeleccionado = anio;
      this.cargarInforme();
    }
  }

  formatearEuro(importe: number): string {
    return `${importe.toFixed(2).replace('.', ',')} €`;
  }

  obtenerNombreMes(numeroMes: number): string {
    return this.meses[numeroMes - 1] || 'Desconocido';
  }

  obtenerAnchoBarra(ingresos: number): number {
    if (this.maximoIngresosMensuales <= 0) return 0;
    return Math.round((ingresos / this.maximoIngresosMensuales) * 100);
  }

  obtenerAlturaBarraAltas(altas: number): number {
    if (this.maximoAltasMensuales <= 0) return 0;
    return Math.round((altas / this.maximoAltasMensuales) * 100);
  }

  descargarCSV(): void {
    if (!this.informe) return;

    const filas: string[][] = [
      ['INFORME FITZONE', String(this.informe.anio)],
      [],
      ['Ingresos anuales', String(this.informe.ingresosAnio)],
      ['Total cuotas', String(this.informe.totalCuotas)],
      ['Cuotas pagadas', String(this.informe.cuotasPagadas)],
      ['Cuotas pendientes', String(this.informe.cuotasPendientes)],
      ['Cuotas canceladas', String(this.informe.cuotasCanceladas)],
      [],
      ['Mes', 'Ingresos (€)']
    ];

    this.informe.ingresosMensuales.forEach(m => {
      filas.push([this.obtenerNombreMes(m.mes), String(m.ingresos)]);
    });

    filas.push([], ['Mes', 'Nuevas altas']);

    this.informe.altasMensuales.forEach(m => {
      filas.push([this.obtenerNombreMes(m.mes), String(m.altas)]);
    });

    const contenido = filas.map(f => f.join(';')).join('\r\n');
    const blob = new Blob(['\uFEFF', contenido], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = `fitzone_informe_${this.informe.anio}.csv`;
    enlace.click();
    URL.revokeObjectURL(url);
  }

  cerrarSesion(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
