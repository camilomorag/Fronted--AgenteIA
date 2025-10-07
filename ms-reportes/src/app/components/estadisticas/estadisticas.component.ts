import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Estadistica {
  ejemplo: string;
  acciones: string[];
}

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estadisticas.component.html',
  styleUrls: ['./estadisticas.component.scss']
})
export class EstadisticasComponent {
  estadisticas: Estadistica = {
    ejemplo: 'Muéstrame la ocupación por parqueaden',
    acciones: [
      'Ocupación hoy',
      'Financiero mensual',
      'Programar semanal',
      'Uso por franja'
    ]
  };
}