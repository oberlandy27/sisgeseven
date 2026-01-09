import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProveedorService } from '../../../services/proveedor.service';
import { Proveedor } from '../../../models/proveedor.model';

@Component({
  selector: 'app-proveedor-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatChipsModule,
    MatIconModule,
    MatCheckboxModule,
    MatSnackBarModule
  ],
  templateUrl: './proveedor-form.component.html',
  styleUrl: './proveedor-form.component.scss'
})
export class ProveedorFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private proveedorService = inject(ProveedorService);
  private snackBar = inject(MatSnackBar);

  proveedorForm: FormGroup;
  proveedorId?: number;
  loading = false;
  isEdit = false;

  categoriasServicio = ['sonido', 'iluminacion', 'pantallas', 'energia', 'personal_tecnico', 'equipamiento', 'otro'];
  serviciosSeleccionados: string[] = [];

  constructor() {
    this.proveedorForm = this.fb.group({
      nombre_empresa: ['', Validators.required],
      contacto_nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: [''],
      direccion: [''],
      servicios_ofrecidos: [[]],
      calificacion: [0],
      experiencia_anos: [''],
      activo: [true],
      notas: ['']
    });
  }

  ngOnInit(): void {
    this.proveedorId = this.route.snapshot.params['id'];
    if (this.proveedorId) {
      this.isEdit = true;
      this.cargarProveedor();
    }
  }

  cargarProveedor(): void {
    if (this.proveedorId) {
      this.proveedorService.obtenerProveedor(this.proveedorId).subscribe({
        next: (proveedor) => {
          this.proveedorForm.patchValue(proveedor);
          this.serviciosSeleccionados = proveedor.servicios_ofrecidos || [];
        }
      });
    }
  }

  toggleServicio(servicio: string): void {
    const index = this.serviciosSeleccionados.indexOf(servicio);
    if (index >= 0) {
      this.serviciosSeleccionados.splice(index, 1);
    } else {
      this.serviciosSeleccionados.push(servicio);
    }
    this.proveedorForm.patchValue({ servicios_ofrecidos: this.serviciosSeleccionados });
  }

  servicioSeleccionado(servicio: string): boolean {
    return this.serviciosSeleccionados.includes(servicio);
  }

  onSubmit(): void {
    if (this.proveedorForm.valid) {
      this.loading = true;
      const proveedorData: Proveedor = {
        ...this.proveedorForm.value,
        servicios_ofrecidos: this.serviciosSeleccionados
      };

      const operation = this.isEdit && this.proveedorId
        ? this.proveedorService.actualizarProveedor(this.proveedorId, proveedorData)
        : this.proveedorService.crearProveedor(proveedorData);

      operation.subscribe({
        next: () => {
          this.snackBar.open(
            `Proveedor ${this.isEdit ? 'actualizado' : 'creado'} exitosamente`,
            'Cerrar',
            { duration: 3000 }
          );
          this.router.navigate(['/admin/proveedores']);
        },
        error: () => {
          this.loading = false;
          this.snackBar.open('Error al guardar el proveedor', 'Cerrar', { duration: 5000 });
        }
      });
    }
  }
}
