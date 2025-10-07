import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  title = 'Agente de IA - ms-reportes';
  subtitle = 'Asistente para Consultar y Crear reportes';
  mensajeUsuario: string = '';
  mensajes: any[] = [];
  estaProcesando: boolean = false;

  enviarMensaje() {
    if (!this.mensajeUsuario.trim()) return;

    // Agregar mensaje del usuario
    this.mensajes.push({
      tipo: 'usuario',
      contenido: this.mensajeUsuario,
      timestamp: new Date()
    });

    const mensajeOriginal = this.mensajeUsuario;
    this.mensajeUsuario = '';
    this.estaProcesando = true;

    // Simular procesamiento de la IA
    setTimeout(() => {
      const respuestaIA = this.generarRespuestaIA(mensajeOriginal);
      this.mensajes.push({
        tipo: 'ia',
        contenido: respuestaIA,
        timestamp: new Date()
      });
      this.estaProcesando = false;
    }, 1500);
  }

  private generarRespuestaIA(mensaje: string): string {
    const mensajeLower = mensaje.toLowerCase();

    if (mensajeLower.includes('ocupación') || mensajeLower.includes('ocupacion')) {
      return `He analizado tu solicitud sobre ocupación. He generado un reporte de ocupación para todos los parqueaderos del período 2025-09-01 a 2025-09-16. 
      
      📊 **Resumen:**
      - Ocupación promedio: 68%
      - Pico máximo: 92%
      - Ingresos estimados: $12.4M
      
      ¿Te gustaría ver más detalles o ajustar algún parámetro?`;
    }

    if (mensajeLower.includes('financiero') || mensajeLower.includes('ingresos')) {
      return `Perfecto, voy a preparar el reporte financiero. 
      
      💰 **Reporte Financiero Mensual:**
      - Ingresos totales: $15.2M
      - Promedio diario: $506,667
      - Día de mayor recaudo: 2025-09-15 ($890,400)
      
      ¿Quieres que exporte este reporte en PDF o Excel?`;
    }

    if (mensajeLower.includes('programar') || mensajeLower.includes('semanal')) {
      return `Entendido, programaré un reporte semanal automático.
      
      ✅ **Reporte programado:**
      - Tipo: Ocupación semanal
      - Frecuencia: Todos los lunes a las 8:00 AM
      - Destinatarios: gerencia@empresa.com
      - Formato: Dashboard + PDF
      
      ¿Deseas modificar alguna configuración?`;
    }

    if (mensajeLower.includes('franja') || mensajeLower.includes('horario')) {
      return `Analizando uso por franjas horarias...
      
      🕒 **Uso por Franjas (Promedio):**
      - 6:00-10:00: 45% ocupación
      - 10:00-14:00: 72% ocupación  
      - 14:00-18:00: 85% ocupación
      - 18:00-22:00: 62% ocupación
      
      La franja de 14:00-18:00 muestra la mayor demanda.`;
    }

    // Respuesta por defecto
    return `He recibido tu mensaje: "${mensaje}". 

Puedo ayudarte con:
🔍 Consultas de ocupación
💰 Reportes financieros  
📅 Programación de reportes
🕒 Análisis por franjas horarias

¿En qué específicamente te puedo asistir?`;
  }

  limpiarChat() {
    this.mensajes = [];
  }
}