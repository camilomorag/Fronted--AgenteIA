import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ConexionMCP {
  servidor: string;
  recurso: string;
  permisos: string[];
}

@Component({
  selector: 'app-conexion-mcp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conexion-mcp.component.html',
  styleUrls: ['./conexion-mcp.component.scss']
})
export class ConexionMCPComponent {
  conexion: ConexionMCP = {
    servidor: 'mcp://agente-reportes',
    recurso: 'db:estadisticas',
    permisos: ['Consultar', 'Crear', 'Borrar']
  };
}