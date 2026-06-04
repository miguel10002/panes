import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { DataService } from '../services/data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private dataService: DataService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const usuario = this.dataService.getUsuarioActual();

    if (!usuario) {
      this.router.navigate(['/login']);
      return false;
    }

    const requiredRole = route.data['role'];
    if (requiredRole && usuario.rol !== requiredRole) {
      this.router.navigate(['/tienda']);
      return false;
    }

    return true;
  }
}
