import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  stock: number;
  imagen: string;
  costo: number;
}

export interface Venta {
  id: string;
  ticket: string;
  fecha: string;
  hora: string;
  items: CartItem[];
  total: number;
  metodo: string;
  estado: string;
  usuario?: string;
}

export interface CartItem extends Producto {
  cantidad: number;
  subtotal: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private carrito = new BehaviorSubject<CartItem[]>([]);
  public carrito$ = this.carrito.asObservable();

  private productos: Producto[] = [
    {
      id: '1',
      nombre: 'Sánguche de Pollo',
      descripcion: 'Pechuga a la plancha con lechuga, tomate y salsa especial',
      precio: 12.90,
      categoria: 'Sanguches',
      stock: 50,
      imagen: 'assets/images/sanguche-pollo.jpg',
      costo: 5.00
    },
    {
      id: '2',
      nombre: 'Sánguche de Carne',
      descripcion: 'Carne jugosa, cebolla caramelizada y queso fundido',
      precio: 13.90,
      categoria: 'Sanguches',
      stock: 40,
      imagen: 'assets/images/sanguche-carne.jpg',
      costo: 6.00
    },
    {
      id: '3',
      nombre: 'Tacos de Pollo',
      descripcion: 'Pollo asado, cebolla y cilantro fresco',
      precio: 11.90,
      categoria: 'Tacos',
      stock: 60,
      imagen: 'assets/images/tacos-pollo.jpg',
      costo: 4.50
    },
    {
      id: '4',
      nombre: 'Tacos de Carne',
      descripcion: 'Carne molida sazonada con especias',
      precio: 12.90,
      categoria: 'Tacos',
      stock: 45,
      imagen: 'assets/images/tacos-carne.jpg',
      costo: 5.00
    },
    {
      id: '5',
      nombre: 'Combo 1',
      descripcion: 'Sánguche + papas + bebida',
      precio: 24.90,
      categoria: 'Combos',
      stock: 100,
      imagen: 'assets/images/combo-1.jpg',
      costo: 10.00
    }
  ];

  private ventas: Venta[] = [];

  constructor() {
    this.cargarDatos();
  }

  // PRODUCTOS
  getProductos(): Observable<Producto[]> {
    return new Observable(observer => {
      observer.next(this.productos);
    });
  }

  getProductosPorCategoria(categoria: string): Observable<Producto[]> {
    return new Observable(observer => {
      observer.next(this.productos.filter(p => p.categoria === categoria));
    });
  }

  getCategorias(): string[] {
    return ['Todos', ...new Set(this.productos.map(p => p.categoria))];
  }

  // CARRITO
  agregarAlCarrito(producto: Producto, cantidad: number = 1): void {
    const carrito = this.carrito.value;
    const existe = carrito.find(i => i.id === producto.id);
    
    if (existe) {
      existe.cantidad += cantidad;
    } else {
      const item: CartItem = {
        ...producto,
        cantidad,
        subtotal: producto.precio * cantidad
      };
      carrito.push(item);
    }
    
    this.actualizarCarrito(carrito);
  }

  cambiarCantidad(productoId: string, cantidad: number): void {
    let carrito = this.carrito.value;
    
    if (cantidad <= 0) {
      carrito = carrito.filter(i => i.id !== productoId);
    } else {
      const item = carrito.find(i => i.id === productoId);
      if (item) {
        item.cantidad = cantidad;
      }
    }
    
    this.actualizarCarrito(carrito);
  }

  limpiarCarrito(): void {
    this.actualizarCarrito([]);
  }

  getCarrito(): Observable<CartItem[]> {
    return this.carrito$;
  }

  getTotalCarrito(): number {
    return this.carrito.value.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  }

  private actualizarCarrito(carrito: CartItem[]): void {
    carrito.forEach(item => {
      item.subtotal = item.precio * item.cantidad;
    });
    this.carrito.next(carrito);
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }

  // VENTAS
  registrarVenta(metodo: string, usuario?: string): Venta {
    const carrito = this.carrito.value;
    const ahora = new Date();
    
    const venta: Venta = {
      id: Date.now().toString(),
      ticket: `TK-${Date.now()}`,
      fecha: ahora.toLocaleDateString('es-PE'),
      hora: ahora.toLocaleTimeString('es-PE'),
      items: carrito,
      total: this.getTotalCarrito(),
      metodo,
      estado: 'Completada',
      usuario
    };
    
    this.ventas.push(venta);
    localStorage.setItem('ventas', JSON.stringify(this.ventas));
    this.limpiarCarrito();
    
    return venta;
  }

  getVentas(): Observable<Venta[]> {
    return new Observable(observer => {
      observer.next(this.ventas);
    });
  }

  private cargarDatos(): void {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
      this.carrito.next(JSON.parse(carritoGuardado));
    }

    const ventasGuardadas = localStorage.getItem('ventas');
    if (ventasGuardadas) {
      this.ventas = JSON.parse(ventasGuardadas);
    }
  }
}
