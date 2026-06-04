# 🍔 ENTRE PANES - Sistema POS Profesional Angular

## ✨ Versión Mejorada y Optimizada

Sistema POS completamente funcional, profesional y responsive para restaurantes, cafeterías y locales de comida rápida.

---

## 📋 Características Principales

### 🔐 **Autenticación**
- ✅ Login seguro con validación de 4 dígitos PIN
- ✅ Selector de rol (Admin/Cajero)
- ✅ Bloqueo de cuenta después de 5 intentos fallidos
- ✅ Recordar último rol utilizado
- ✅ Manejo de sesiones con SessionStorage

### 🏪 **Módulo Público (Tienda)**
- ✅ Catálogo dinámico de productos
- ✅ Filtro por categorías
- ✅ Carrito de compras funcionando
- ✅ Visualización de productos con imágenes
- ✅ Responsive design móvil

### 👨‍💼 **Panel Administrador**
- ✅ Dashboard con estadísticas en tiempo real
- ✅ Gráficas de ventas diarias
- ✅ Gestión de inventario y kardex
- ✅ Registro de compras a proveedores
- ✅ Cierre de caja con exportación PDF
- ✅ Gestión de proveedores (CRUD)
- ✅ Administración de usuarios
- ✅ Reportes generables (Ventas, Clientes, Inventario)
- ✅ Visualización de historial de ventas

### 💳 **Panel Cajero (POS)**
- ✅ Interfaz optimizada para punto de venta
- ✅ Grid de productos con selección rápida
- ✅ Carrito en tiempo real
- ✅ Control de cantidad (+ y -)
- ✅ Múltiples métodos de pago (Efectivo, Tarjeta, Yape, Plin)
- ✅ Descuentos aplicables
- ✅ Modal de confirmación
- ✅ Registro de ventas instantáneo
- ✅ Dashboard del cajero

---

## 🚀 Instalación Rápida

### Requisitos
- Node.js 18+ 
- Angular 21+
- npm 9+

### Pasos

```bash
# 1. Descomprimir el ZIP en tu proyecto Angular
unzip src-angular-optimizado.zip

# 2. Reemplazar carpeta src
rm -rf src/*
cp -r /ruta/descargada/src/* ./src/

# 3. Instalar dependencias
npm install

# 4. Ejecutar servidor de desarrollo
ng serve
# o
npm start

# 5. Acceder a http://localhost:4200
```

---

## 🔐 Credenciales de Prueba

| Rol | Usuario | PIN | Permisos |
|-----|---------|-----|----------|
| **Administrador** | `admin` | `1234` | Acceso completo |
| **Cajero** | `cajero1` | `4321` | POS, Dashboard, Cierre |

---

## 📱 Rutas Disponibles

```
/login                      → Página de autenticación
/tienda                     → Menú público
/admin/dashboard            → Dashboard principal
/admin/inventario          → Gestión de stock
/admin/compras             → Registro de compras
/admin/caja                → Cierre de caja
/admin/proveedores         → Gestión proveedores
/admin/administracion       → Usuarios y config
/admin/reportes            → Generación reportes
/cajero/pos                → Sistema POS
/cajero/dashboard          → Dashboard cajero
/cajero/caja               → Cierre caja cajero
```

---

## 🛠️ Estructura del Proyecto

```
src/
├── app/
│   ├── modules/
│   │   ├── auth/                    ← Login profesional
│   │   │   └── components/login/
│   │   ├── public/                  ← Tienda pública
│   │   │   └── components/store/
│   │   ├── admin/                   ← Panel administrativo
│   │   │   └── components/
│   │   │       ├── dashboard/       ← Estadísticas
│   │   │       ├── inventario/      ← Stock
│   │   │       ├── compras/         ← Compras
│   │   │       ├── caja/            ← Cierre caja
│   │   │       ├── proveedores/     ← Proveedores
│   │   │       ├── reportes/        ← Reportes
│   │   │       ├── administracion/  ← Usuarios
│   │   │       ├── ventas/          ← Historial
│   │   │       └── layout/          ← Sidebar
│   │   └── cashier/                 ← Panel cajero
│   │       └── components/
│   │           ├── pos/             ← Sistema POS
│   │           ├── dashboard/
│   │           └── layout/
│   ├── services/
│   │   └── data.service.ts          ← Gestión de datos
│   ├── guards/
│   │   └── auth.guard.ts            ← Protección de rutas
│   ├── app-routing.module.ts        ← Rutas principales
│   ├── app.module.ts                ← Módulo raíz
│   └── app.component.ts
├── assets/
│   └── images/                      ← 10 imágenes incluidas
├── styles.css                       ← Estilos globales
├── index.html
└── main.ts
```

---

## 💻 Componentes Principales

### **LoginComponent**
```typescript
- Selector de rol (Admin/Cajero)
- Validación de credenciales
- Seguridad contra fuerza bruta
- Recordar preferencia
- Redirección automática
```

### **DashboardComponent (Admin)**
```typescript
- Estadísticas en tiempo real
- Ventas del día
- Tickets emitidos
- Ganancias estimadas
- Últimas transacciones
- Métodos de pago más usados
- Horario pico de ventas
```

### **PosComponent (Cajero)**
```typescript
- Grid de productos por categoría
- Carrito en tiempo real
- Control de cantidad
- Descuentos aplicables
- Métodos de pago seleccionables
- Modal de confirmación
- Registro instantáneo de venta
```

### **StoreComponent (Público)**
```typescript
- Catálogo de productos
- Filtro por categorías
- Carrito lateral
- Visualización responsiva
- Confirmación de pedidos
```

---

## 🎨 Personalización

### Cambiar Colores

Edita `/src/styles.css`:

```css
:root {
  --primary: #2D6A4F;           /* Verde principal */
  --secondary: #F5C518;          /* Amarillo */
  --danger: #E63946;             /* Rojo */
  --success: #06A77D;            /* Verde éxito */
}
```

### Agregar Productos

Edita `/src/app/services/data.service.ts`:

```typescript
private productosData: Producto[] = [
  {
    id: 16,
    nombre: "Nuevo Producto",
    categoria: "Sanguches",
    precio: 15.90,
    img: "assets/images/imagen.png",
    desc: "Descripción del producto"
  }
  // ... más productos
];
```

### Agregar Usuarios

```typescript
private usuariosData: Usuario[] = [
  {
    id: 3,
    nombre: "Juan Pérez",
    usuario: "juan",
    pin: "5678",
    rol: "cajero",
    activo: true
  }
];
```

---

## 📊 Interfaces de Datos

```typescript
// Usuario
interface Usuario {
  id: number;
  nombre: string;
  usuario: string;
  pin: string;
  rol: 'admin' | 'cajero';
  email?: string;
  activo?: boolean;
}

// Producto
interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  img: string;
  desc: string;
  stock?: number;
  costo?: number;
}

// Venta
interface Venta {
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
```

---

## 🔄 Métodos Principales (DataService)

```typescript
// Autenticación
getUsuarios(): Usuario[]
setUsuarioActual(usuario: Usuario | null): void
getUsuarioActual(): Usuario | null
getUsuarioActual$(): Observable<Usuario | null>

// Productos
getProductos(): Producto[]
getProductosByCategoria(cat: string): Producto[]
getCategorias(): string[]

// Carrito
agregarAlCarrito(producto: Producto, qty?: number): void
cambiarCarritoQty(id: number, qty: number): void
limpiarCarrito(): void
getCarrito(): CartItem[]
getCarrito$(): Observable<CartItem[]>
getCartTotal(): number
getCartQty(): number

// Ventas
registrarVenta(metodo: string): void
getVentas(): Venta[]
getTotalVentasHoy(): number
getTotalTicketsHoy(): number
getTotalAnuladasHoy(): number
```

---

## 🎯 Mejoras Implementadas

✨ **Código Modular** - Arquitectura limpia y mantenible  
✨ **RxJS Reactivo** - Flujos de datos eficientes  
✨ **Guards de Seguridad** - Protección de rutas por rol  
✨ **UI/UX Profesional** - Interfaz moderna y limpia  
✨ **Responsive Design** - Funciona en móvil y desktop  
✨ **Validaciones Robustas** - Entrada de datos segura  
✨ **Lazy Loading** - Carga dinámica de módulos  
✨ **Optimización de Performance** - Carga rápida  
✨ **SessionStorage** - Persistencia de sesión  
✨ **TypeScript Strict** - Tipado fuerte

---

## 🐛 Solución de Problemas

### Las imágenes no se ven
```bash
# Verificar que existan en src/assets/images/
ls src/assets/images/

# Si faltan, copiarlas desde backup
```

### Errores de módulos
```bash
# Limpiar e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Puertos ocupados
```bash
# Usar puerto alternativo
ng serve --port 4300
```

### Estilos no se cargan
```bash
# Verificar angular.json contenga styles.css
# En "styles": ["src/styles.css"]

# Si necesario, reconstruir
ng build --prod
```

---

## 📦 Dependencias

El proyecto solo requiere las dependencias estándar de Angular:

- `@angular/core`
- `@angular/common`
- `@angular/forms`
- `@angular/router`
- `@angular/platform-browser`
- `rxjs`
- `zone.js`

**No requiere librerías externas adicionales.**

---

## 🚀 Comandos Útiles

```bash
# Desarrollo
ng serve

# Build producción optimizado
ng build --prod

# Build análisis
ng build --prod --stats-json

# Generar componente
ng g c modules/admin/components/nuevo

# Generar servicio
ng g s services/nuevo

# Ejecutar tests
ng test

# Linting
ng lint
```

---

## ✅ Checklist de Verificación

- [ ] Login funciona correctamente
- [ ] Admin puede acceder a todos los módulos
- [ ] Cajero puede usar el POS sin problemas
- [ ] Carrito suma y resta correctamente
- [ ] Las imágenes se cargan
- [ ] Responsive en móvil
- [ ] Sin errores en consola
- [ ] Sesión persiste al recargar
- [ ] Logout funciona correctamente
- [ ] Routes protegidas redirigen

---

## 🔒 Seguridad

⚠️ **Notas Importantes:**

1. **Mock Data**: Los datos están en memoria, perfecto para desarrollo y pruebas.
2. **SessionStorage**: Para producción, implementar JWT y cookies seguras.
3. **PIN en cliente**: En producción, validar en servidor con hash.
4. **HTTPS**: Siempre usar conexión segura en producción.
5. **CORS**: Configurar adecuadamente con el backend.

---

## 📈 Próximos Pasos para Producción

1. ✅ Conectar API REST backend (Laravel/Node)
2. ✅ Implementar autenticación JWT
3. ✅ Base de datos MySQL/PostgreSQL
4. ✅ Validaciones en servidor
5. ✅ Logs de auditoría
6. ✅ Certificados SSL
7. ✅ Testing automatizado
8. ✅ CI/CD pipeline
9. ✅ Monitoreo y alertas
10. ✅ Backup automático

---

## 📞 Soporte

Si encuentras problemas:

1. Revisa la consola del navegador (F12 → Console)
2. Verifica los errores en la terminal de Angular
3. Asegúrate que Node.js está actualizado
4. Intenta limpiar caché: `ng serve --poll`
5. Reinstala dependencias si es necesario

---

## 📄 Licencia

Proyecto Propietario © 2026 Entre Panes

---

**¡Tu sistema POS está listo para usar!** 🎉

Más información: Contacta al equipo de desarrollo.
