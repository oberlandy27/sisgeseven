import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ServicioTecnicoService } from '../../../services/servicio-tecnico.service';
import { ServicioTecnico } from '../../../models/servicio-tecnico.model';

@Component({
  selector: 'app-servicio-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './servicio-form.component.html',
  styleUrl: './servicio-form.component.scss'
})
export class ServicioFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private servicioTecnicoService = inject(ServicioTecnicoService);
  private snackBar = inject(MatSnackBar);

  servicioForm: FormGroup;
  servicioId?: number;
  loading = false;
  isEdit = false;

  categorias = ['sonido', 'iluminacion', 'pantallas', 'energia', 'personal_tecnico', 'equipamiento', 'otro'];
  unidadesMedida = ['horas', 'dias', 'unidad', 'metros', 'kilovatios', 'personas'];

  constructor() {
    this.servicioForm = this.fb.group({
      nombre: ['', Validators.required],
      categoria: ['', Validators.required],
      descripcion: [''],
      unidad_medida: ['unidad', Validators.required],
      precio_base: [''],
      activo: [true]
    });
  }

  ngOnInit(): void {
    this.servicioId = this.route.snapshot.params['id'];
    if (this.servicioId) {
      this.isEdit = true;
      this.cargarServicio();
    }
  }

  cargarServicio(): void {
    if (this.servicioId) {
      this.servicioTecnicoService.obtenerServicio(this.servicioId).subscribe({
        next: (servicio) => {
          this.servicioForm.patchValue(servicio);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.servicioForm.valid) {
      this.loading = true;
      const servicioData: ServicioTecnico = this.servicioForm.value;

      const operation = this.isEdit && this.servicioId
        ? this.servicioTecnicoService.actualizarServicio(this.servicioId, servicioData)
        : this.servicioTecnicoService.crearServicio(servicioData);

      operation.subscribe({
        next: () => {
          this.snackBar.open(
            `Servicio técnico ${this.isEdit ? 'actualizado' : 'creado'} exitosamente`,
            'Cerrar',
            { duration: 3000 }
          );
          this.router.navigate(['/admin/servicios-tecnicos']);
        },
        error: () => {
          this.loading = false;
          this.snackBar.open('Error al guardar el servicio técnico', 'Cerrar', { duration: 5000 });
        }
      });
    }
  }
}
