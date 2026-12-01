import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService, PlanRegistro } from '../../services/auth';

export interface PlanVista extends PlanRegistro {
  descripcion: string;
  destacado: boolean;
}

@Component({
  selector: 'app-membresia',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './membresia.html',
  styleUrl: './membresia.css'
})
export class MembresiaComponent implements OnInit {
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  planes: PlanVista[] = [
    {
      id: 1,
      nombre: 'Cuota Sala',
      precioMensual: 24.90,
      descripcion: 'Acceso ilimitado a sala de musculación, peso libre y zona cardio sin permanencia.',
      destacado: false
    },
    {
      id: 2,
      nombre: 'Cuota Total',
      precioMensual: 34.90,
      descripcion: 'Sala fitness completa más acceso ilimitado a todas las clases colectivas dirigidas.',
      destacado: true
    },
    {
      id: 3,
      nombre: 'Cuota Pro + Coach',
      precioMensual: 54.90,
      descripcion: 'Todo lo incluido en Cuota Total más revisión mensual con entrenador personal y toalla.',
      destacado: false
    }
  ];

  ngOnInit(): void {
    this.authService.obtenerPlanes().subscribe({
      next: (datos) => {
        if (datos && datos.length > 0) {
          this.planes = datos.map((plan, idx) => ({
            ...plan,
            descripcion: this.obtenerDescripcion(plan.nombre, idx),
            destacado: idx === 1
          }));
          this.cdr.markForCheck();
        }
      },
      error: () => {
        // Mantiene los planes de respaldo si el backend no responde
      }
    });
  }

  private obtenerDescripcion(nombre: string, indice: number): string {
    const n = nombre.toLowerCase();
    if (n.includes('basic') || n.includes('básic') || n.includes('sala') || indice === 0) {
      return 'Acceso ilimitado a sala de musculación, peso libre y zona cardio sin permanencia.';
    }
    if (n.includes('premium') || n.includes('total') || indice === 1) {
      return 'Sala fitness completa más acceso ilimitado a todas las clases colectivas dirigidas.';
    }
    return 'Todas las actividades incluidas más seguimiento mensual con entrenador y servicios extra.';
  }
}
