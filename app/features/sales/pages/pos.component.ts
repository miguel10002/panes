import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService, Producto } from '../../../core/services/data.service';

@Component({
  selector: 'app-pos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pos.component.html',
  styleUrls: ['./pos.component.css']
})
export class PosComponent implements OnInit {
  productos: Producto[] = [];
  categorias: string[] = [];
  categoriaSeleccionada = 'Todos';
  carrito: any[] = [];
  metodo = 'Efectivo';
  descuento = 0;
  total = 0;
  loading = false;

  constructor(private dataService: DataService, public router: Router) {}

  ngOnInit(): void {
    this.dataService.getProductos().subscribe(p => this.productos = p);
    this.categorias = this.dataService.getCategorias();
    this.dataService.getCarrito().subscribe(c => {
      this.carrito = c;
      this.calcularTotal();
    });
  }

  filtrarCategoria(cat: string): void {
    this.categoriaSeleccionada = cat;
    if (cat === 'Todos') {
      this.dataService.getProductos().subscribe(p => this.productos = p);
    } else {
      this.dataService.getProductosPorCategoria(cat).subscribe(p => this.productos = p);
    }
  }

  agregarProducto(p: Producto): void {
    this.dataService.agregarAlCarrito(p);
  }

  cambiarCantidad(id: string, cantidad: number): void {
    this.dataService.cambiarCantidad(id, cantidad);
  }

  calcularTotal(): void {
    const base = this.dataService.getTotalCarrito();
    this.total = base - (base * (this.descuento / 100));
  }

  cobrar(): void {
    if (this.carrito.length === 0) return;
    
    this.loading = true;
    setTimeout(() => {
      const venta = this.dataService.registrarVenta(this.metodo);
      alert(`Venta registrada: ${venta.ticket}`);
      this.descuento = 0;
      this.loading = false;
    }, 500);
  }

  limpiar(): void {
    if (confirm('¿Descartar pedido?')) {
      this.dataService.limpiarCarrito();
      this.descuento = 0;
    }
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}
