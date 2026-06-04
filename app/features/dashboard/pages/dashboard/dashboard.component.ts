import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Venta } from '../../../core/services/data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  ventas: Venta[] = [];
  totalVentas = 0;
  totalTickets = 0;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getVentas().subscribe(v => {
      this.ventas = v;
      this.totalVentas = v.reduce((sum, venta) => sum + venta.total, 0);
      this.totalTickets = v.length;
    });
  }
}
