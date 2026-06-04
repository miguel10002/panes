import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService, Producto, CartItem } from '../../../../services/data.service';

@Component({
  selector: 'app-store',
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class StoreComponent implements OnInit {
  productos: Producto[] = [];
  categorias: string[] = [];
  categoriaSeleccionada = 'Todos';
  cartOpen = false;

  constructor(public dataService: DataService, private router: Router) {}

  ngOnInit(): void {
    this.productos = this.dataService.getProductos();
    this.categorias = this.dataService.getCategorias();
  }

  filtrarCategoria(cat: string): void {
    this.categoriaSeleccionada = cat;
    this.productos = cat === 'Todos' ? this.dataService.getProductos() : this.dataService.getProductosByCategoria(cat);
  }

  agregarAlCarrito(p: Producto): void {
    this.dataService.agregarAlCarrito(p);
  }

  cambiarCarritoQty(id: number, qty: number): void {
    this.dataService.cambiarCarritoQty(id, qty);
  }

  getTotalCarrito(): number {
    return this.dataService.getCartTotal();
  }

  getCartQty(): number {
    return this.dataService.getCartQty();
  }

  toggleCarrito(): void {
    this.cartOpen = !this.cartOpen;
  }

  irALogin(): void {
    this.router.navigate(['/login']);
  }

  confirmarPedido(): void {
    if (this.dataService.getCarrito().length === 0) return;
    alert('Pedido confirmado. Pasa a caja para completar.');
    this.dataService.limpiarCarrito();
    this.cartOpen = false;
  }
}
