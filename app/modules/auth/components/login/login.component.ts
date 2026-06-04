import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../../../services/data.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class LoginComponent implements OnInit, OnDestroy {
  selectedRole: 'admin' | 'cajero' = 'admin';
  loginForm: FormGroup;
  showPassword = false;
  errorMsg = '';
  successMsg = '';
  loading = false;
  attemptCount = 0;
  maxAttempts = 5;
  blocked = false;
  blockTimer: any;
  
  private destroy$ = new Subject<void>();

  constructor(private fb: FormBuilder, private dataService: DataService, public router: Router) {
    this.loginForm = this.fb.group({
      usuario: ['', [Validators.required, Validators.minLength(3)]],
      pin: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]]
    });
  }

  ngOnInit(): void {
    // Check if already logged in
    const currentUser = this.dataService.getUsuarioActual();
    if (currentUser) {
      this.navigateByRole(currentUser.rol);
    }

    // Load saved preferences
    const savedRole = localStorage.getItem('lastRole');
    if (savedRole === 'admin' || savedRole === 'cajero') {
      this.selectedRole = savedRole;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.blockTimer) clearTimeout(this.blockTimer);
  }

  selectRole(role: 'admin' | 'cajero'): void {
    this.selectedRole = role;
    localStorage.setItem('lastRole', role);
    this.errorMsg = '';
    this.successMsg = '';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  doLogin(): void {
    this.errorMsg = '';
    this.successMsg = '';

    if (this.blocked) {
      this.errorMsg = '⏳ Demasiados intentos. Por favor, intenta de nuevo más tarde.';
      return;
    }

    if (this.loginForm.invalid) {
      if (!this.loginForm.get('usuario')?.value) {
        this.errorMsg = 'Por favor ingresa el usuario';
      } else if (!this.loginForm.get('pin')?.value) {
        this.errorMsg = 'Por favor ingresa el PIN (4 dígitos)';
      } else {
        this.errorMsg = 'El PIN debe ser 4 dígitos numéricos';
      }
      return;
    }

    this.loading = true;
    const { usuario, pin } = this.loginForm.value;

    // Simulate network delay
    setTimeout(() => {
      const found = this.dataService.getUsuarios().find(
        u => u.usuario === usuario && u.pin === pin && u.rol === this.selectedRole
      );

      if (!found) {
        this.attemptCount++;
        
        if (this.attemptCount >= this.maxAttempts) {
          this.blocked = true;
          this.errorMsg = `❌ Acceso bloqueado por 5 minutos (${this.maxAttempts} intentos fallidos)`;
          
          this.blockTimer = setTimeout(() => {
            this.blocked = false;
            this.attemptCount = 0;
            this.errorMsg = '';
          }, 300000); // 5 minutes
        } else {
          this.errorMsg = `❌ Credenciales incorrectas (${this.attemptCount}/${this.maxAttempts})`;
        }
        
        this.loading = false;
        this.loginForm.reset();
        return;
      }

      // Success
      if (!found.activo) {
        this.errorMsg = '⚠️ Esta cuenta ha sido desactivada';
        this.loading = false;
        return;
      }

      this.successMsg = `✓ ¡Bienvenido ${found.nombre}!`;
      this.dataService.setUsuarioActual(found);
      this.attemptCount = 0;

      setTimeout(() => {
        this.loading = false;
        this.navigateByRole(found.rol);
      }, 1000);
    }, 600);
  }

  private navigateByRole(role: 'admin' | 'cajero'): void {
    if (role === 'admin') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/cajero/pos']);
    }
  }
}
