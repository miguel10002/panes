import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Venta } from '../../../../services/data.service';

@Component({
  selector: 'app-ventas',
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class VentasComponent implements OnInit {
  
  ventasHoy: Venta[] = [];
  totalVentas = 0;
  totalTickets = 0;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.ventasHoy = this.dataService.getVentas();
    this.totalVentas = this.ventasHoy.reduce((sum, v) => sum + v.total, 0);
    this.totalTickets = this.ventasHoy.length;
  }

  getEstadoClass(estado: string): string {
    return estado === 'Completada' ? 'badge-success' : 'badge-danger';
  }
}
