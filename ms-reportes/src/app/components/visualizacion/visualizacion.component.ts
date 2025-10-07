import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-visualizacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './visualizacion.component.html',
  styleUrls: ['./visualizacion.component.scss']
})
export class VisualizacionComponent {
  opciones = ['Consultar', 'Visualización'];
  
  generarBarrasMock(): number[] {
    return Array.from({length: 12}, () => Math.floor(Math.random() * 100) + 20);
  }
}