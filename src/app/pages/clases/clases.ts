import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface ClaseCatalogo {
  nombre: string;
  categoria: 'Fuerza y Tono' | 'Cardio y Ciclo' | 'Alta Intensidad' | 'Cuerpo y Mente';
  duracion: string;
  sala: string;
  intensidad: 'Baja' | 'Media' | 'Alta';
  descripcion: string;
}

@Component({
  selector: 'app-clases',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './clases.html',
  styleUrl: './clases.css'
})
export class ClasesComponent {
  categorias: string[] = [
    'Todas',
    'Fuerza y Tono',
    'Cardio y Ciclo',
    'Alta Intensidad',
    'Cuerpo y Mente'
  ];

  categoriaSeleccionada = 'Todas';

  clases: ClaseCatalogo[] = [
    {
      nombre: 'Body Pump',
      categoria: 'Fuerza y Tono',
      duracion: '55 min',
      sala: 'Sala 1',
      intensidad: 'Media',
      descripcion: 'Entrenamiento con barra y discos al ritmo de la música para tonificar y ganar resistencia muscular en todo el cuerpo.'
    },
    {
      nombre: 'Ciclo Indoor',
      categoria: 'Cardio y Ciclo',
      duracion: '45 min',
      sala: 'Sala Ciclo',
      intensidad: 'Alta',
      descripcion: 'Sesión cardiovascular sobre bicicleta estática combinando cadencias, subidas y sprints guiados por monitor.'
    },
    {
      nombre: 'HIIT Functional',
      categoria: 'Alta Intensidad',
      duracion: '45 min',
      sala: 'Box Funcional',
      intensidad: 'Alta',
      descripcion: 'Intervalos de alta intensidad con kettlebells, cajones, trineo y remo Concept2 para mejorar potencia y resistencia.'
    },
    {
      nombre: 'Pilates Mat',
      categoria: 'Cuerpo y Mente',
      duracion: '55 min',
      sala: 'Sala 2',
      intensidad: 'Baja',
      descripcion: 'Trabajo de control postural, fortalecimiento del core, respiración y movilidad articular en colchoneta.'
    },
    {
      nombre: 'GAP (Glúteos, Abdomen y Piernas)',
      categoria: 'Fuerza y Tono',
      duracion: '45 min',
      sala: 'Sala 1',
      intensidad: 'Media',
      descripcion: 'Sesión localizada de tonificación del tren inferior y zona media con bandas elásticas, mancuernas y peso corporal.'
    },
    {
      nombre: 'Yoga Vinyasa',
      categoria: 'Cuerpo y Mente',
      duracion: '60 min',
      sala: 'Sala 2',
      intensidad: 'Baja',
      descripcion: 'Secuencias fluidas que enlazan movimiento y respiración para ganar flexibilidad, equilibrio y descarga muscular.'
    }
  ];

  get clasesFiltradas(): ClaseCatalogo[] {
    if (this.categoriaSeleccionada === 'Todas') {
      return this.clases;
    }
    return this.clases.filter(c => c.categoria === this.categoriaSeleccionada);
  }
}
