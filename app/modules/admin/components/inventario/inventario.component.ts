import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Insumo } from '../../../../services/data.service';

@Component({
  selector: 'app-inventario',
  templateUrl: './inventario.component.html',
  styleUrls: ['./inventario.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class InventarioComponent implements OnInit {
  
  insumos: Insumo[] = [];
  totalValor = 0;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.insumos = this.dataService.getInsumos();
    this.calcularTotal();
  }

  calcularTotal(): void {
    this.totalValor = this.insumos.reduce((sum, i) => sum + (i.cantidad * i.costo), 0);
  }

  getEstadoStock(cantidad: number): string {
    return cantidad > 10 ? 'sufficient' : cantidad > 5 ? 'warning' : 'critical';
  }
}
