import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ConsultaComponent } from './components/consulta/consulta.component';
import { EstadisticasComponent } from './components/estadisticas/estadisticas.component';
import { ConexionMCPComponent } from './components/conexion-mcp/conexion-mcp.component';
import { VisualizacionComponent } from './components/visualizacion/visualizacion.component';
import { AccionesComponent } from './components/acciones/acciones.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ConsultaComponent,
    EstadisticasComponent,
    ConexionMCPComponent,
    VisualizacionComponent,
    AccionesComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'ms-reportes';
}