import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DistribucionPlan {
  nombrePlan: string;
  totalSocios: number;
}

export interface PlanAdmin {
  id: number;
  nombre: string;
  precioMensual: number;
  tipo: string;
}

export interface GuardarPlan {
  nombre: string;
  precioMensual: number;
  tipo: string;
}

export interface AdminResumen {
  totalSocios: number;
  sociosActivos: number;
  sociosSuspendidos: number;
  totalPlanes: number;
  ingresosMes: number;
  cuotasPendientes: number;
  distribucionSociosPorPlan: DistribucionPlan[];
}

export interface SocioAdmin {
  id: number;
  dni: string;
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  matricula: string | null;
  activo: boolean;
  fechaAlta: string;
  plan: PlanAdmin | null;
}

export interface PaginaSociosAdmin {
  content: SocioAdmin[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface CuotaAdmin {
  id: number;
  mes: number;
  anio: number;
  importe: number;
  estado: string;
  fechaPago: string | null;
  socioId: number;
  nombreSocio: string;
  apellidosSocio: string;
  dni: string;
  nombrePlan: string;
}

export interface PaginaCuotasAdmin {
  content: CuotaAdmin[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface IngresoMensual {
  mes: number;
  ingresos: number;
}

export interface AltaMensual {
  mes: number;
  altas: number;
}

export interface InformeAdmin {
  anio: number;
  ingresosAnio: number;
  cuotasPagadas: number;
  cuotasPendientes: number;
  cuotasCanceladas: number;
  totalCuotas: number;
  ingresosMensuales: IngresoMensual[];
  totalAltasAnio: number;
  altasMensuales: AltaMensual[];
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private baseUrl = 'http://localhost:8081';

  constructor(private http: HttpClient) {}

  obtenerResumen(): Observable<AdminResumen> {
    return this.http.get<AdminResumen>(`${this.baseUrl}/admin/resumen`);
  }

  listarPlanes(): Observable<PlanAdmin[]> {
    return this.http.get<PlanAdmin[]>(`${this.baseUrl}/planes`);
  }

  crearPlan(datos: GuardarPlan): Observable<PlanAdmin> {
    return this.http.post<PlanAdmin>(`${this.baseUrl}/admin/planes`, datos);
  }

  actualizarPlan(id: number, datos: GuardarPlan): Observable<PlanAdmin> {
    return this.http.put<PlanAdmin>(`${this.baseUrl}/admin/planes/${id}`, datos);
  }

  listarSocios(pagina = 0, tamanio = 100): Observable<PaginaSociosAdmin> {
    return this.http.get<PaginaSociosAdmin>(`${this.baseUrl}/socios?page=${pagina}&size=${tamanio}`);
  }

  cambiarEstadoSocio(id: number, activo: boolean): Observable<SocioAdmin> {
    return this.http.patch<SocioAdmin>(`${this.baseUrl}/socios/${id}/estado?activo=${activo}`, null);
  }

  listarCuotas(pagina = 0, tamanio = 20): Observable<PaginaCuotasAdmin> {
    return this.http.get<PaginaCuotasAdmin>(`${this.baseUrl}/admin/cuotas?page=${pagina}&size=${tamanio}`);
  }

  obtenerInforme(anio?: number): Observable<InformeAdmin> {
    const url = anio ? `${this.baseUrl}/admin/informes?anio=${anio}` : `${this.baseUrl}/admin/informes`;
    return this.http.get<InformeAdmin>(url);
  }
}
