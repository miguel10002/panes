import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  usuario = 'admin';
  password = '';
  showPassword = false;
  loading = false;
  errorMsg = '';
  selectedRole: 'admin' | 'cajero' = 'admin';

  constructor(public authService: AuthService, public router: Router) {}

  login(): void {
    this.errorMsg = '';
    if (!this.usuario || !this.password) {
      this.errorMsg = 'Completa todos los campos';
      return;
    }

    this.loading = true;
    setTimeout(() => {
      if (this.authService.login(this.usuario, this.password)) {
        this.router.navigate([this.selectedRole === 'admin' ? '/admin' : '/pos']);
      } else {
        this.errorMsg = 'Usuario o contraseña incorrectos';
        this.password = '';
        this.loading = false;
      }
    }, 600);
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}
