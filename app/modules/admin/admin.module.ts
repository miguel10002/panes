import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AdminLayoutComponent } from './components/layout/layout.component';
import { CierreCajasComponent } from './components/cierreCajas/cierreCajas.component';
import { InventarioComponent } from './components/inventario/inventario.component';
import { ProveedoresComponent } from './components/proveedores/proveedores.component';
import { VentasComponent } from './components/ventas/ventas.component';
import { AdministracionComponent } from './components/administracion/administracion.component';
import { ReportesComponent } from './components/reportes/reportes.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'caja', component: CierreCajasComponent },
      { path: 'inventario', component: InventarioComponent },
      { path: 'proveedores', component: ProveedoresComponent },
      { path: 'ventas', component: VentasComponent },
      { path: 'administracion', component: AdministracionComponent },
      { path: 'reportes', component: ReportesComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    AdminLayoutComponent,
    DashboardComponent,
    CierreCajasComponent,
    InventarioComponent,
    ProveedoresComponent,
    VentasComponent,
    AdministracionComponent,
    ReportesComponent
  ]
})
export class AdminModule { }
