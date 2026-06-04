import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Usuario {
  id: number;
  nombre: string;
  usuario: string;
  pin: string;
  rol: 'admin' | 'cajero';
  email?: string;
  activo?: boolean;
}

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  img: string;
  desc: string;
  stock?: number;
  costo?: number;
}

export interface CartItem extends Producto {
  qty: number;
}

export interface Venta {
  id: number;
  ticket: string;
  fecha: string;
  hora: string;
  items: CartItem[];
  total: number;
  metodo: 'Efectivo' | 'Tarjeta' | 'Yape' | 'Plin';
  estado: 'Completada' | 'Anulada' | 'Pendiente';
  descuento?: number;
  usuario?: string;
}

export interface Insumo {
  id: number;
  nombre: string;
  cantidad: number;
  costo: number;
  proveedor: string;
  unidad: string;
  stockMinimo?: number;
  fechaIngreso?: string;
}

export interface Proveedor {
  id: number;
  nombre: string;
  razonSocial: string;
  ruc: string;
  tel: string;
  email: string;
  direccion?: string;
  activo?: boolean;
}

export interface CierreCaja {
  id: number;
  fecha: string;
  apertura: number;
  efectivo: number;
  tarjeta: number;
  yape: number;
  plin: number;
  total: number;
  diferencia: number;
  estado: 'Abierta' | 'Cerrada';
  usuario?: string;
}

export interface Rol {
  id: number;
  nombre: string;
  descripcion: string;
  permisos: string[];
  fechaCreacion: string;
}

export interface ReporteEstadistica {
  label: string;
  valor: number;
  icono: string;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private usuarioActual$ = new BehaviorSubject<Usuario | null>(null);
  private carrito$ = new BehaviorSubject<CartItem[]>([]);
  private ventas$ = new BehaviorSubject<Venta[]>([]);
  private loading$ = new BehaviorSubject<boolean>(false);
  private roles$ = new BehaviorSubject<Rol[]>([]);

  private usuariosData: Usuario[] = [
    { id: 1, nombre: 'Carlos Quispe', usuario: 'admin', pin: '1234', rol: 'admin' },
    { id: 2, nombre: 'María López', usuario: 'cajero1', pin: '4321', rol: 'cajero' },
  ];

  private rolesData: Rol[] = [
    { 
      id: 1, 
      nombre: 'Administrador', 
      descripcion: 'Acceso total al sistema',
      permisos: ['crear', 'editar', 'eliminar', 'ver', 'generar_reportes', 'gestionar_usuarios', 'gestionar_roles'],
      fechaCreacion: '2025-01-01'
    },
    { 
      id: 2, 
      nombre: 'Cajero', 
      descripcion: 'Registra ventas y cierre de caja',
      permisos: ['ver', 'crear_ventas', 'cerrar_caja'],
      fechaCreacion: '2025-01-01'
    },
    { 
      id: 3, 
      nombre: 'Almacenero', 
      descripcion: 'Gestiona inventario y proveedores',
      permisos: ['ver', 'editar', 'inventario', 'proveedores'],
      fechaCreacion: '2025-01-02'
    },
  ];

  private productosData: Producto[] = [
    { id: 1, nombre: 'Sánguche de Pollo', categoria: 'Sanguches', precio: 12.90, img: 'assets/images/Sanguche_Pollo.png', desc: 'Pechuga a la plancha con lechuga, tomate y salsa especial' },
    { id: 2, nombre: 'Sánguche de Carne', categoria: 'Sanguches', precio: 13.90, img: 'assets/images/Sanguche_carne.png', desc: 'Carne jugosa, cebolla caramelizada y queso fundido' },
    { id: 3, nombre: 'Sánguche Mixto Especial', categoria: 'Sanguches', precio: 15.90, img: 'assets/images/Sanguche_Pollo.png', desc: 'Pollo + carne + doble queso + salsa de la casa' },
    { id: 4, nombre: 'Tacos de Pollo', categoria: 'Tacos', precio: 11.90, img: 'assets/images/Tacos_Pollo.png', desc: '2 tacos con pollo dorado, cilantro y limón fresco' },
    { id: 5, nombre: 'Tacos de Carne', categoria: 'Tacos', precio: 12.90, img: 'assets/images/Tacos_Carne.png', desc: '2 tacos con carne de res, cebolla y salsa verde' },
    { id: 6, nombre: 'Enchilada de Carne', categoria: 'Enchiladas', precio: 14.90, img: 'assets/images/Enchiladas.png', desc: 'Enchilada rellena de carne con salsa roja casera' },
    { id: 7, nombre: 'Enchilada de Pollo', categoria: 'Enchiladas', precio: 14.90, img: 'assets/images/Enchiladas.png', desc: 'Enchilada con pollo deshebrado y queso gratinado' },
    { id: 8, nombre: 'Papas Personal', categoria: 'Papas', precio: 7.90, img: 'assets/images/Combo_Sanguches.png', desc: 'Porción personal de papas fritas crujientes' },
    { id: 9, nombre: 'Papas Familiar', categoria: 'Papas', precio: 14.90, img: 'assets/images/Combo_Sanguches.png', desc: 'Porción familiar para compartir' },
    { id: 10, nombre: 'Combo 1', categoria: 'Combos', precio: 24.90, img: 'assets/images/Combo_Sanguches.png', desc: 'Sánguche + Papas Personal + Bebida' },
    { id: 11, nombre: 'Combo 2', categoria: 'Combos', precio: 19.90, img: 'assets/images/Combo_Tacos.png', desc: '2 Tacos + Bebida' },
    { id: 12, nombre: 'Combo 3', categoria: 'Combos', precio: 26.90, img: 'assets/images/Combo_Sanguches.png', desc: 'Enchilada + Papas Personal + Bebida' },
    { id: 13, nombre: 'Combo Familiar', categoria: 'Combos', precio: 59.90, img: 'assets/images/Combo_Sanguches.png', desc: 'Papas Familiar + 2 Bebidas + 2 Sánguches' },
    { id: 14, nombre: 'Inca Kola 500ml', categoria: 'Bebidas', precio: 3.50, img: 'assets/images/IncaKola.png', desc: 'Bebida nacional favorita bien fría' },
    { id: 15, nombre: 'Coca Cola 500ml', categoria: 'Bebidas', precio: 3.50, img: 'assets/images/IncaKola.png', desc: 'Clásica Coca Cola bien fría' },
  ];

  private insumosData: Insumo[] = [
    { id: 1, nombre: 'Pechuga de Pollo', cantidad: 12.5, costo: 15.00, proveedor: 'Avícola San José', unidad: 'kg' },
    { id: 2, nombre: 'Carne de Res', cantidad: 8.0, costo: 28.00, proveedor: 'Carnes Andinas', unidad: 'kg' },
    { id: 3, nombre: 'Pan de Hamburguesa', cantidad: 80, costo: 0.30, proveedor: 'Panadería Del Valle', unidad: 'unidad' },
    { id: 4, nombre: 'Papas Amarillas', cantidad: 20.0, costo: 2.50, proveedor: 'Mercado Central', unidad: 'kg' },
    { id: 5, nombre: 'Inca Kola 500ml', cantidad: 48, costo: 1.80, proveedor: 'Distribuidora Norte', unidad: 'unidad' },
    { id: 6, nombre: 'Coca Cola 500ml', cantidad: 2, costo: 1.80, proveedor: 'Distribuidora Norte', unidad: 'unidad' },
    { id: 7, nombre: 'Queso Fundido', cantidad: 5.0, costo: 12.00, proveedor: 'Lácteos Huamanga', unidad: 'kg' },
    { id: 8, nombre: 'Tortillas', cantidad: 0, costo: 0.20, proveedor: 'Tortillería La Fe', unidad: 'unidad' },
  ];

  private proveedoresData: Proveedor[] = [
    { id: 1, nombre: 'Carlos Asto', razonSocial: 'Avícola San José S.A.C.', ruc: '20456789012', tel: '966-111-222', email: 'avicola@sjose.pe' },
    { id: 2, nombre: 'Rosa Palomino', razonSocial: 'Carnes Andinas E.I.R.L.', ruc: '20345678901', tel: '966-333-444', email: 'carnes@andinas.pe' },
    { id: 3, nombre: 'Pedro Huamán', razonSocial: 'Panadería Del Valle', ruc: '10234567890', tel: '966-555-666', email: 'pandelvalle@gmail.com' },
    { id: 4, nombre: 'Ana Torres', razonSocial: 'Distribuidora Norte S.A.C.', ruc: '20567890123', tel: '966-777-888', email: 'distribnorte@pe.com' },
  ];

  private ventasHoyData: Venta[] = [
    { id: 1, ticket: '#0021', fecha: '2025-01-15', hora: '08:32', items: [], total: 28.40, metodo: 'Efectivo', estado: 'Completada' },
    { id: 2, ticket: '#0022', fecha: '2025-01-15', hora: '09:10', items: [], total: 25.80, metodo: 'Tarjeta', estado: 'Completada' },
    { id: 3, ticket: '#0023', fecha: '2025-01-15', hora: '10:45', items: [], total: 14.90, metodo: 'Efectivo', estado: 'Anulada' },
    { id: 4, ticket: '#0024', fecha: '2025-01-15', hora: '11:20', items: [], total: 59.90, metodo: 'Yape', estado: 'Completada' },
    { id: 5, ticket: '#0025', fecha: '2025-01-15', hora: '12:05', items: [], total: 13.90, metodo: 'Efectivo', estado: 'Completada' },
  ];

  constructor() {
    this.loadUsuario();
    this.ventas$.next([...this.ventasHoyData]);
  }

  private loadUsuario(): void {
    const stored = sessionStorage.getItem('ep_usuario');
    if (stored) {
      try {
        this.usuarioActual$.next(JSON.parse(stored));
      } catch (e) {
        sessionStorage.removeItem('ep_usuario');
      }
    }
  }

  // Usuario
  getUsuarios(): Usuario[] {
    return this.usuariosData;
  }

  setUsuarioActual(usuario: Usuario | null): void {
    this.usuarioActual$.next(usuario);
    if (usuario) {
      sessionStorage.setItem('ep_usuario', JSON.stringify(usuario));
    } else {
      sessionStorage.removeItem('ep_usuario');
      this.carrito$.next([]);
    }
  }

  getUsuarioActual$(): Observable<Usuario | null> {
    return this.usuarioActual$.asObservable();
  }

  getUsuarioActual(): Usuario | null {
    return this.usuarioActual$.getValue();
  }

  // Productos
  getProductos(): Producto[] {
    return this.productosData;
  }

  getProductosByCategoria(categoria: string): Producto[] {
    return this.productosData.filter(p => p.categoria === categoria);
  }

  getCategorias(): string[] {
    return ['Todos', ...Array.from(new Set(this.productosData.map(p => p.categoria)))];
  }

  // Carrito
  agregarAlCarrito(producto: Producto, qty: number = 1): void {
    const current = this.carrito$.getValue();
    const existe = current.find(i => i.id === producto.id);

    if (existe) {
      existe.qty += qty;
    } else {
      current.push({ ...producto, qty });
    }
    this.carrito$.next([...current]);
  }

  cambiarCarritoQty(id: number, qty: number): void {
    const current = this.carrito$.getValue();
    if (qty <= 0) {
      this.carrito$.next(current.filter(i => i.id !== id));
    } else {
      const item = current.find(i => i.id === id);
      if (item) {
        item.qty = qty;
        this.carrito$.next([...current]);
      }
    }
  }

  limpiarCarrito(): void {
    this.carrito$.next([]);
  }

  getCarrito(): CartItem[] {
    return this.carrito$.getValue();
  }

  getCarrito$(): Observable<CartItem[]> {
    return this.carrito$.asObservable();
  }

  getCartTotal(): number {
    return this.carrito$.getValue().reduce((sum, item) => sum + (item.precio * item.qty), 0);
  }

  getCartQty(): number {
    return this.carrito$.getValue().reduce((sum, item) => sum + item.qty, 0);
  }

  // Ventas
  registrarVenta(metodo: 'Efectivo' | 'Tarjeta' | 'Yape' | 'Plin'): void {
    const carrito = this.carrito$.getValue();
    if (carrito.length === 0) return;

    const total = this.getCartTotal();
    const venta: Venta = {
      id: this.ventasHoyData.length + 1,
      ticket: `#${String(this.ventasHoyData.length + 1).padStart(4, '0')}`,
      fecha: new Date().toISOString().split('T')[0],
      hora: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
      items: [...carrito],
      total,
      metodo,
      estado: 'Completada'
    };

    this.ventasHoyData.push(venta);
    const ventas = this.ventas$.getValue();
    ventas.push(venta);
    this.ventas$.next([...ventas]);
    this.carrito$.next([]);
  }

  getVentas(): Venta[] {
    return this.ventasHoyData;
  }

  getVentas$(): Observable<Venta[]> {
    return this.ventas$.asObservable();
  }

  // Estadísticas
  getTotalVentasHoy(): number {
    return this.ventasHoyData.filter(v => v.estado === 'Completada').reduce((sum, v) => sum + v.total, 0);
  }

  getTotalTicketsHoy(): number {
    return this.ventasHoyData.filter(v => v.estado === 'Completada').length;
  }

  getTotalAnuladasHoy(): number {
    return this.ventasHoyData.filter(v => v.estado === 'Anulada').length;
  }

  // Insumos
  getInsumos(): Insumo[] {
    return this.insumosData;
  }

  // Proveedores
  getProveedores(): Proveedor[] {
    return this.proveedoresData;
  }

  agregarProveedor(proveedor: Proveedor): void {
    proveedor.id = (this.proveedoresData.length > 0 ? Math.max(...this.proveedoresData.map(p => p.id)) : 0) + 1;
    this.proveedoresData.push(proveedor);
  }

  // Loading
  setLoading(loading: boolean): void {
    this.loading$.next(loading);
  }

  getLoading$(): Observable<boolean> {
    return this.loading$.asObservable();
  }

  // Roles
  getRoles(): Rol[] {
    return this.rolesData;
  }

  getRoles$(): Observable<Rol[]> {
    return this.roles$.asObservable();
  }

  agregarRol(rol: Rol): void {
    rol.id = (this.rolesData.length > 0 ? Math.max(...this.rolesData.map(r => r.id)) : 0) + 1;
    rol.fechaCreacion = new Date().toISOString().split('T')[0];
    this.rolesData.push(rol);
    this.roles$.next([...this.rolesData]);
  }

  editarRol(rolActualizado: Rol): void {
    const index = this.rolesData.findIndex(r => r.id === rolActualizado.id);
    if (index !== -1) {
      this.rolesData[index] = rolActualizado;
      this.roles$.next([...this.rolesData]);
    }
  }

  eliminarRol(id: number): void {
    this.rolesData = this.rolesData.filter(r => r.id !== id);
    this.roles$.next([...this.rolesData]);
  }

  // Reportes
  getReportesEstadisticas(): ReporteEstadistica[] {
    return [
      {
        label: 'Ventas Totales',
        valor: this.getTotalVentasHoy(),
        icono: 'attach_money',
        color: 'success'
      },
      {
        label: 'Tickets Hoy',
        valor: this.getTotalTicketsHoy(),
        icono: 'receipt',
        color: 'info'
      },
      {
        label: 'Ventas Anuladas',
        valor: this.getTotalAnuladasHoy(),
        icono: 'cancel',
        color: 'danger'
      },
      {
        label: 'Usuarios',
        valor: this.usuariosData.length,
        icono: 'people',
        color: 'warning'
      },
      {
        label: 'Productos',
        valor: this.productosData.length,
        icono: 'shopping_bag',
        color: 'primary'
      },
      {
        label: 'Roles',
        valor: this.rolesData.length,
        icono: 'admin_panel_settings',
        color: 'secondary'
      }
    ];
  }
}
