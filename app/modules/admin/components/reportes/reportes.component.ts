import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Venta, ReporteEstadistica } from '../../../../services/data.service';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ReportesComponent implements OnInit {
  ventas: Venta[] = [];
  estadisticas: ReporteEstadistica[] = [];
  filtroMetodo: string = '';
  filtroEstado: string = '';
  metodos = ['Efectivo', 'Tarjeta', 'Yape', 'Plin'];
  estados = ['Completada', 'Anulada'];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.ventas = this.dataService.getVentas();
    this.estadisticas = this.dataService.getReportesEstadisticas();
  }

  get ventasFiltradas(): Venta[] {
    return this.ventas.filter(v => {
      const cumpleMetodo = !this.filtroMetodo || v.metodo === this.filtroMetodo;
      const cumpleEstado = !this.filtroEstado || v.estado === this.filtroEstado;
      return cumpleMetodo && cumpleEstado;
    });
  }

  getTotalMetodo(metodo: string): number {
    return this.ventasFiltradas
      .filter(v => v.metodo === metodo && v.estado === 'Completada')
      .reduce((sum, v) => sum + v.total, 0);
  }

  getTotalEstado(estado: string): number {
    return this.ventasFiltradas
      .filter(v => v.estado === estado)
      .length;
  }

  getColorEstadistica(color: string): string {
    const colores: { [key: string]: string } = {
      'success': '#48bb78',
      'info': '#4299e1',
      'danger': '#f56565',
      'warning': '#ed8936',
      'primary': '#667eea',
      'secondary': '#718096'
    };
    return colores[color] || '#667eea';
  }

  limpiarFiltros(): void {
    this.filtroMetodo = '';
    this.filtroEstado = '';
  }

  exportarCSV(): void {
    let csv = 'Ticket,Fecha,Hora,Total,Método,Estado\n';
    this.ventasFiltradas.forEach(v => {
      csv += `${v.ticket},${v.fecha},${v.hora},${v.total},${v.metodo},${v.estado}\n`;
    });
    
    const elemento = document.createElement('a');
    elemento.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    elemento.download = 'reporte_ventas.csv';
    elemento.click();
  }
}
