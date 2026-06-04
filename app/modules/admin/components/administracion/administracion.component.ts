import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService, Rol } from '../../../../services/data.service';

@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html',
  styleUrls: ['./administracion.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class AdministracionComponent implements OnInit {
  roles: Rol[] = [];
  rolForm: FormGroup;
  showForm = false;
  editandoRol: Rol | null = null;
  permisosDisponibles = [
    { valor: 'crear', label: 'Crear' },
    { valor: 'editar', label: 'Editar' },
    { valor: 'eliminar', label: 'Eliminar' },
    { valor: 'ver', label: 'Ver' },
    { valor: 'generar_reportes', label: 'Generar Reportes' },
    { valor: 'gestionar_usuarios', label: 'Gestionar Usuarios' },
    { valor: 'gestionar_roles', label: 'Gestionar Roles' },
    { valor: 'crear_ventas', label: 'Crear Ventas' },
    { valor: 'cerrar_caja', label: 'Cerrar Caja' },
    { valor: 'inventario', label: 'Inventario' },
    { valor: 'proveedores', label: 'Proveedores' }
  ];

  constructor(private dataService: DataService, private fb: FormBuilder) {
    this.rolForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      permisos: [[], Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarRoles();
  }

  cargarRoles(): void {
    this.roles = this.dataService.getRoles();
  }

  abrirFormulario(): void {
    this.showForm = true;
    this.editandoRol = null;
    this.rolForm.reset();
  }

  cerrarFormulario(): void {
    this.showForm = false;
    this.editandoRol = null;
    this.rolForm.reset();
  }

  editarRol(rol: Rol): void {
    this.editandoRol = rol;
    this.showForm = true;
    this.rolForm.patchValue({
      nombre: rol.nombre,
      descripcion: rol.descripcion,
      permisos: rol.permisos
    });
  }

  guardarRol(): void {
    if (this.rolForm.invalid) return;

    const nuevoRol: Rol = {
      id: this.editandoRol?.id || 0,
      nombre: this.rolForm.value.nombre,
      descripcion: this.rolForm.value.descripcion,
      permisos: this.rolForm.value.permisos || [],
      fechaCreacion: this.editandoRol?.fechaCreacion || new Date().toISOString().split('T')[0]
    };

    if (this.editandoRol) {
      this.dataService.editarRol(nuevoRol);
    } else {
      this.dataService.agregarRol(nuevoRol);
    }

    this.cargarRoles();
    this.cerrarFormulario();
  }

  eliminarRol(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este rol?')) {
      this.dataService.eliminarRol(id);
      this.cargarRoles();
    }
  }

  togglePermiso(permiso: string): void {
    const permisos = this.rolForm.get('permisos')?.value || [];
    const index = permisos.indexOf(permiso);
    if (index > -1) {
      permisos.splice(index, 1);
    } else {
      permisos.push(permiso);
    }
    this.rolForm.patchValue({ permisos });
  }

  tienePermiso(permiso: string): boolean {
    const permisos = this.rolForm.get('permisos')?.value || [];
    return permisos.includes(permiso);
  }
}
