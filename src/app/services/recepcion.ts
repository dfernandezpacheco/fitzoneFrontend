import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PlanRecepcion {
  id: number;
  nombre: string;
  precioMensual: number;
}

export interface SocioRecepcion {
  id: number;
  dni: string;
  nombre: string;
  apellidos: string;
  email: string | null;
  telefono: string | null;
  matricula: string | null;
  activo: boolean;
  fechaAlta: string;
  plan: PlanRecepcion | null;
}

export interface RecepcionResumen {
  sociosActivos: number;
  pagosPendientes: number;
  turnosHoy: number;
  reservasHoy: number;
  sociosRecientes: SocioRecepcion[];
}

export interface PaginaSociosRecepcion {
  content: SocioRecepcion[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface CrearSocioRecepcion {
  dni: string;
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  matricula: string;
  planId: number;
}

export interface CuotaRecepcion {
  id: number;
  mes: number;
  anio: number;
  importe: number;
  estado: string;
  fechaPago: string | null;
  socioId: number | null;
  nombreSocio: string | null;
  apellidosSocio: string | null;
  dni: string | null;
  nombrePlan: string | null;
}

export interface PaginaCuotasRecepcion {
  content: CuotaRecepcion[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface ResumenCuotasRecepcion {
  totalCuotas: number;
  cuotasPagadas: number;
  cuotasPendientes: number;
  cuotasCanceladas: number;
}

export interface MonitorRecepcion {
  id: number;
  nombre: string;
  apellido: string;
  telefono: number;
}

export interface TurnoRecepcion {
  id: number;
  nombre: string;
  dia: string;
  hora: string;
  duracion: string;
  sala: string;
  aforoMaximo: number;
  monitorId: number;
  nombreMonitor: string;
  reservasConfirmadas: number;
}

export interface CrearTurnoRecepcion {
  nombre: string;
  fecha: string;
  hora: string;
  duracion: string;
  sala: string;
  aforoMaximo: number;
  monitorId: number;
}

export interface ReservaRecepcion {
  reservaId: number;
  socioId: number;
  nombreSocio: string;
  apellidoSocio: string;
  fechaReserva: string;
  estado: boolean;
  asistio: boolean | null;
}

export interface ReservaListadoRecepcion {
  reservaId: number;
  actividadId: number;
  nombreActividad: string;
  dia: string;
  hora: string;
  nombreSocio: string;
  dniSocio: string;
  nombreMonitor: string | null;
  estado: boolean;
  asistio: boolean | null;
}

@Injectable({
  providedIn: 'root'
})
export class RecepcionService {
  private baseUrl = 'http://localhost:8081';

  constructor(private http: HttpClient) {}

  obtenerResumen(): Observable<RecepcionResumen> {
    return this.http.get<RecepcionResumen>(`${this.baseUrl}/recepcion/resumen`);
  }

  listarSocios(pagina = 0, tamanio = 20): Observable<PaginaSociosRecepcion> {
    return this.http.get<PaginaSociosRecepcion>(`${this.baseUrl}/socios?page=${pagina}&size=${tamanio}`);
  }

  listarPlanes(): Observable<PlanRecepcion[]> {
    return this.http.get<PlanRecepcion[]>(`${this.baseUrl}/planes`);
  }

  crearSocio(datos: CrearSocioRecepcion): Observable<SocioRecepcion> {
    return this.http.post<SocioRecepcion>(`${this.baseUrl}/socios`, datos);
  }

  listarCuotas(pagina = 0, tamanio = 20): Observable<PaginaCuotasRecepcion> {
    return this.http.get<PaginaCuotasRecepcion>(`${this.baseUrl}/recepcion/cuotas?page=${pagina}&size=${tamanio}`);
  }

  obtenerResumenCuotas(): Observable<ResumenCuotasRecepcion> {
    return this.http.get<ResumenCuotasRecepcion>(`${this.baseUrl}/recepcion/cuotas/resumen`);
  }

  registrarPago(id: number): Observable<CuotaRecepcion> {
    return this.http.patch<CuotaRecepcion>(`${this.baseUrl}/recepcion/cuotas/${id}/pagar`, null);
  }

  listarTurnos(fecha: string): Observable<TurnoRecepcion[]> {
    return this.http.get<TurnoRecepcion[]>(`${this.baseUrl}/recepcion/turnos?fecha=${fecha}`);
  }

  listarMonitores(): Observable<MonitorRecepcion[]> {
    return this.http.get<MonitorRecepcion[]>(`${this.baseUrl}/recepcion/turnos/monitores`);
  }

  crearTurno(datos: CrearTurnoRecepcion): Observable<TurnoRecepcion> {
    return this.http.post<TurnoRecepcion>(`${this.baseUrl}/recepcion/turnos`, datos);
  }

  listarReservasActividad(actividadId: number): Observable<ReservaRecepcion[]> {
    return this.http.get<ReservaRecepcion[]>(`${this.baseUrl}/recepcion/turnos/${actividadId}/reservas`);
  }

  listarReservas(desde: string, hasta: string): Observable<ReservaListadoRecepcion[]> {
    return this.http.get<ReservaListadoRecepcion[]>(`${this.baseUrl}/recepcion/reservas?desde=${desde}&hasta=${hasta}`);
  }

  actualizarAsistencia(actividadId: number, reservaId: number, asistio: boolean): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/recepcion/turnos/${actividadId}/reservas/${reservaId}/asistencia`, { asistio });
  }

  cancelarReserva(actividadId: number, reservaId: number): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/recepcion/turnos/${actividadId}/reservas/${reservaId}/cancelar`, {});
  }
}
