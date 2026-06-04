import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService, Producto } from '../../../core/services/data.service';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.css']
})
export class StoreComponent implements OnInit {
  productos: Producto[] = [];
  categorias: string[] = [];
  categoriaSeleccionada = 'Todos';
  cartOpen = false;
  carrito: any[] = [];

  constructor(private dataService: DataService, public router: Router) {}

  ngOnInit(): void {
    this.dataService.getProductos().subscribe(p => this.productos = p);
    this.categorias = this.dataService.getCategorias();
    this.dataService.getCarrito().subscribe(c => this.carrito = c);
  }

  filtrarCategoria(cat: string): void {
    this.categoriaSeleccionada = cat;
    if (cat === 'Todos') {
      this.dataService.getProductos().subscribe(p => this.productos = p);
    } else {
      this.dataService.getProductosPorCategoria(cat).subscribe(p => this.productos = p);
    }
  }

  agregarCarrito(producto: Producto): void {
    this.dataService.agregarAlCarrito(producto);
  }

  getTotalCarrito(): number {
    return this.dataService.getTotalCarrito();
  }

  irCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
