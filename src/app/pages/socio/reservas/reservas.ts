import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { SocioService, ReservaSocio } from '../../../services/socio';

type FiltroReservaSocio = 'todas' | 'activas' | 'canceladas';

@Component({
  selector: 'app-reservas-socio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css',
})
export class ReservasSocioComponent implements OnInit {
  reservas = signal<ReservaSocio[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');
  cancelando = signal<number | null>(null);
  filtro = signal<FiltroReservaSocio>('activas');
  usuario = sessionStorage.getItem('usuario') || 'Socio';

  constructor(
    private service: SocioService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.cargarReservas();
  }

  cargarReservas(): void {
    this.cargando.set(true);
    this.error.set('');
    this.service.listarMisReservas().subscribe({
      next: (r) => {
        this.reservas.set(r);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.cargando.set(false);
        if (e.status === 401) {
          this.cerrarSesion();
          return;
        }
        this.error.set(e.error?.message || 'No se pudieron cargar tus reservas.');
      },
    });
  }

  cambiarFiltro(nuevoFiltro: FiltroReservaSocio): void {
    this.filtro.set(nuevoFiltro);
  }

  get visibles(): ReservaSocio[] {
    return this.reservas().filter(
      (r) =>
        this.filtro() === 'todas' ||
        (this.filtro() === 'activas' ? r.estado : !r.estado),
    );
  }

  cancelar(reserva: ReservaSocio): void {
    this.error.set('');
    this.mensaje.set('');
    this.cancelando.set(reserva.id);

    this.service.cancelarReserva(reserva.id).subscribe({
      next: () => {
        this.cancelando.set(null);
        this.reservas.update((lista) =>
          lista.map((item) =>
            item.id === reserva.id ? { ...item, estado: false } : item
          )
        );
        this.mensaje.set(`Reserva de ${reserva.actividadNombre} cancelada correctamente.`);
      },
      error: (e: HttpErrorResponse) => {
        this.cancelando.set(null);
        if (e.status === 401) {
          this.cerrarSesion();
          return;
        }
        this.error.set(e.error?.message || 'No se pudo cancelar la reserva.');
      },
    });
  }

  fecha(f: string): string {
    const d = new Date(f);
    return Number.isNaN(d.getTime())
      ? 'Fecha no disponible'
      : new Intl.DateTimeFormat('es-ES', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(d);
  }

  cerrarSesion(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
