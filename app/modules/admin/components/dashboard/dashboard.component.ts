import { Component, OnInit } from '@angular/core';
import { DataService, Venta } from '../../../../services/data.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class DashboardComponent implements OnInit {
  ventasHoy: Venta[] = [];
  totalVentas = 0;
  totalTickets = 0;
  totalAnuladas = 0;
  ganancia = 0;
  promedioVenta = 0;
  crecimiento = 5.2;
  horaPico = '';
  metodoMayor = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadDashboardData();
    // Actualizar cada 30 segundos
    setInterval(() => this.loadDashboardData(), 30000);
  }

  private loadDashboardData(): void {
    this.ventasHoy = this.dataService.getVentas().slice(-10);
    this.totalVentas = this.dataService.getTotalVentasHoy();
    this.totalTickets = this.dataService.getTotalTicketsHoy();
    this.totalAnuladas = this.dataService.getTotalAnuladasHoy();
    
    // Calcular ganancia estimada (60% de margen)
    this.ganancia = this.totalVentas * 0.6;
    
    // Promedio de venta
    this.promedioVenta = this.totalTickets > 0 ? this.totalVentas / this.totalTickets : 0;
    
    // Método de pago más usado
    const metodos: any = {};
    this.ventasHoy.forEach(v => {
      metodos[v.metodo] = (metodos[v.metodo] || 0) + 1;
    });
    this.metodoMayor = Object.keys(metodos).length > 0 
      ? Object.keys(metodos).reduce((a, b) => metodos[a] > metodos[b] ? a : b)
      : '-';
    
    // Hora pico
    const horas: any = {};
    this.ventasHoy.forEach(v => {
      const hora = v.hora.split(':')[0];
      horas[hora] = (horas[hora] || 0) + 1;
    });
    this.horaPico = Object.keys(horas).length > 0
      ? Object.keys(horas).reduce((a, b) => horas[a] > horas[b] ? a : b) + ':00'
      : '-';
  }

  getStatusColor(estado: string): string {
    return estado === 'Completada' ? 'success' : 'danger';
  }

  getMethodIcon(metodo: string): string {
    const icons: any = {
      'Efectivo': '💵',
      'Tarjeta': '💳',
      'Yape': '📱',
      'Plin': '📱'
    };
    return icons[metodo] || '💰';
  }
}
