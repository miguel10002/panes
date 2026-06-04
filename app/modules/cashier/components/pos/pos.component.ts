import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService, Producto, CartItem } from '../../../../services/data.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-pos',
  templateUrl: './pos.component.html',
  styleUrls: ['./pos.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class PosComponent implements OnInit, OnDestroy {
  productos: Producto[] = [];
  categorias: string[] = [];
  categoriaSeleccionada = 'Todos';
  metodoSeleccionado: 'Efectivo' | 'Tarjeta' | 'Yape' | 'Plin' = 'Efectivo';
  carrito: CartItem[] = [];
  showModal = false;
  descuento = 0;
  notas = '';
  procesando = false;
  ventaRegistrada = false;
  ultimoTicket: string = '';
  readonly metodosPago = ['Efectivo', 'Tarjeta', 'Yape', 'Plin'] as const;

  private destroy$ = new Subject<void>();

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.productos = this.dataService.getProductos();
    this.categorias = this.dataService.getCategorias();
    
    this.dataService.getCarrito$()
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => this.carrito = items);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  filtrarCategoria(cat: string): void {
    this.categoriaSeleccionada = cat;
    if (cat === 'Todos') {
      this.productos = this.dataService.getProductos();
    } else {
      this.productos = this.dataService.getProductosByCategoria(cat);
    }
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

  getTotalConDescuento(): number {
    const total = this.getTotalCarrito();
    return total - (total * (this.descuento / 100));
  }

  cobrar(): void {
    if (this.carrito.length === 0) {
      alert('Por favor agrega productos al carrito');
      return;
    }

    if (!this.metodoSeleccionado) {
      alert('Selecciona un método de pago');
      return;
    }

    this.showModal = true;
  }

  confirmarCobro(): void {
    this.procesando = true;

    setTimeout(() => {
      this.dataService.registrarVenta(this.metodoSeleccionado);
      this.procesando = false;
      this.ventaRegistrada = true;
      this.ultimoTicket = this.dataService.getVentas()[this.dataService.getVentas().length - 1]?.ticket || '';
      
      setTimeout(() => {
        this.cerrarModal();
        this.resetForm();
        this.ventaRegistrada = false;
      }, 2000);
    }, 1000);
  }

  cerrarModal(): void {
    this.showModal = false;
  }

  limpiarCart(): void {
    if (confirm('¿Descartar este pedido?')) {
      this.dataService.limpiarCarrito();
      this.descuento = 0;
      this.notas = '';
    }
  }

  private resetForm(): void {
    this.descuento = 0;
    this.notas = '';
    this.metodoSeleccionado = 'Efectivo';
  }

  imprimirTicket(): void {
    window.print();
  }
}
