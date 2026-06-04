import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { PosComponent } from './components/pos/pos.component';
import { CashierLayoutComponent } from './components/layout/layout.component';

const routes: Routes = [
  {
    path: '',
    component: CashierLayoutComponent,
    children: [
      { path: 'pos', component: PosComponent },
      { path: '', redirectTo: 'pos', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes), CashierLayoutComponent, PosComponent]
})
export class CashierModule { }
