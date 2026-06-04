import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cierreCajas',
  templateUrl: './cierreCajas.component.html',
  styleUrls: ['./cierreCajas.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class CierreCajasComponent implements OnInit {
  
  efectivoRegistrado = 1500.00;
  efectivoEsperado = 1480.50;
  estado = 'Abierta';

  get diferencia(): number {
    return this.efectivoRegistrado - this.efectivoEsperado;
  }

  constructor() {}

  ngOnInit(): void {}

  cerrarCaja(): void {
    if (confirm('¿Estás seguro de que deseas cerrar la caja?')) {
      this.estado = 'Cerrada';
      alert('Caja cerrada exitosamente');
    }
  }

  requerirAjuste(): void {
    alert('Diferencia registrada. Por favor verifica el conteo.');
  }
}
