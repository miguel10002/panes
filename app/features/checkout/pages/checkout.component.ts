import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  carrito: any[] = [];
  metodo = 'Efectivo';
  total = 0;
  loading = false;

  constructor(private dataService: DataService, public router: Router) {
    this.dataService.getCarrito().subscribe(c => {
      this.carrito = c;
      this.total = this.dataService.getTotalCarrito();
    });
  }

  confirmarPedido(): void {
    if (this.carrito.length === 0) return;
    
    this.loading = true;
    setTimeout(() => {
      const venta = this.dataService.registrarVenta(this.metodo);
      alert(`Venta registrada: ${venta.ticket}`);
      this.router.navigate(['/tienda']);
    }, 500);
  }

  volver(): void {
    this.router.navigate(['/tienda']);
  }
}
