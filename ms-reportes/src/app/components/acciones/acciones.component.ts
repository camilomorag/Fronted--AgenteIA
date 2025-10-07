import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Accion {
  nombre: string;
  icono: string;
}

@Component({
  selector: 'app-acciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './acciones.component.html',
  styleUrls: ['./acciones.component.scss']
})
export class AccionesComponent {
  acciones: Accion[] = [
    { nombre: 'Exportar PDF', icono: '📄' },
    { nombre: 'Exportar Excel', icono: '📊' },
    { nombre: 'Compartir enlace', icono: '🔗' }
  ];
}