import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Reporte {
  tipo: string;
  resumen: string;
  parqueadero: string;
  ocupacionPromedio: string;
  picoMaximo: string;
  ingresosEstimados: string;
}

@Component({
  selector: 'app-consulta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './consulta.component.html',
  styleUrls: ['./consulta.component.scss']
})
export class ConsultaComponent {
  reportes: Reporte[] = [
    {
      tipo: 'Ocupación por parqueaden',
      resumen: 'Tipo: ocupacion · Parqueadero: Todos · Periodo: 2025-09-01 a 2025-09-16 · Formato: dashboard',
      parqueadero: 'Todos',
      ocupacionPromedio: '68%',
      picoMaximo: '92%',
      ingresosEstimados: '$ 12.4M'
    }
  ];
}