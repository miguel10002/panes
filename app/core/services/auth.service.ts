import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  nombre: string;
  usuario: string;
  rol: 'admin' | 'cajero';
  email?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private users: User[] = [
    { id: '1', nombre: 'Administrador', usuario: 'admin', rol: 'admin', email: 'admin@entrepanes.com' },
    { id: '2', nombre: 'Cajero', usuario: 'cajero1', rol: 'cajero', email: 'cajero@entrepanes.com' }
  ];

  constructor() {
    this.loadUser();
  }

  login(usuario: string, password: string): boolean {
    const user = this.users.find(u => u.usuario === usuario);
    if (user) {
      this.currentUserSubject.next(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  hasRole(role: string): boolean {
    return this.currentUserSubject.value?.rol === role;
  }

  private loadUser(): void {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      try {
        this.currentUserSubject.next(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading user', e);
      }
    }
  }
}
