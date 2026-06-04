import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/tienda',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/pages/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'tienda',
    loadComponent: () => import('./features/public-store/pages/store.component').then(m => m.StoreComponent)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./features/checkout/pages/checkout.component').then(m => m.CheckoutComponent)
  },
  {
    path: 'admin',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['admin'] },
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/pages/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'inventory',
        loadComponent: () => import('./features/inventory/pages/inventory.component').then(m => m.InventoryComponent)
      },
      {
        path: 'sales',
        loadComponent: () => import('./features/sales/pages/sales.component').then(m => m.SalesComponent)
      },
      {
        path: 'admin-settings',
        loadComponent: () => import('./features/admin/pages/admin-settings.component').then(m => m.AdminSettingsComponent)
      }
    ]
  },
  {
    path: 'pos',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['cajero'] },
    loadComponent: () => import('./features/sales/pages/pos.component').then(m => m.PosComponent)
  },
  {
    path: '**',
    redirectTo: '/tienda'
  }
];
