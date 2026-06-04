import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Proveedor } from '../../../../services/data.service';

@Component({
  selector: 'app-proveedores',
  templateUrl: './proveedores.component.html',
  styleUrls: ['./proveedores.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ProveedoresComponent implements OnInit {
  
  proveedores: Proveedor[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.proveedores = this.dataService.getProveedores();
  }
}
