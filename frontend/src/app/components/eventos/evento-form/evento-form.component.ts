import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EventoService } from '../../../services/evento.service';
import { Evento } from '../../../models/evento.model';

@Component({
  selector: 'app-evento-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './evento-form.component.html',
  styleUrl: './evento-form.component.scss'
})
export class EventoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private eventoService = inject(EventoService);
  private snackBar = inject(MatSnackBar);

  eventoForm: FormGroup;
  eventoId?: number;
  loading = false;
  isEdit = false;

  tiposEvento = ['concierto', 'conferencia', 'festival', 'deportivo', 'corporativo', 'otro'];
  estados = ['planificacion', 'cotizacion', 'contratado', 'en_curso', 'completado', 'cancelado'];

  constructor() {
    this.eventoForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: [''],
      fecha_inicio: ['', Validators.required],
      fecha_fin: ['', Validators.required],
      ubicacion: ['', Validators.required],
      capacidad_estimada: [''],
      tipo_evento: ['', Validators.required],
      estado: ['planificacion'],
      presupuesto_estimado: [''],
      notas: ['']
    });
  }

  ngOnInit(): void {
    this.eventoId = this.route.snapshot.params['id'];
    if (this.eventoId) {
      this.isEdit = true;
      this.cargarEvento();
    }
  }

  cargarEvento(): void {
    if (this.eventoId) {
      this.eventoService.obtenerEvento(this.eventoId).subscribe({
        next: (evento) => {
          this.eventoForm.patchValue({
            ...evento,
            fecha_inicio: new Date(evento.fecha_inicio),
            fecha_fin: new Date(evento.fecha_fin)
          });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.eventoForm.valid) {
      this.loading = true;
      const eventoData: Evento = {
        ...this.eventoForm.value,
        fecha_inicio: this.eventoForm.value.fecha_inicio.toISOString(),
        fecha_fin: this.eventoForm.value.fecha_fin.toISOString()
      };

      const operation = this.isEdit && this.eventoId
        ? this.eventoService.actualizarEvento(this.eventoId, eventoData)
        : this.eventoService.crearEvento(eventoData);

      operation.subscribe({
        next: () => {
          this.snackBar.open(
            `Evento ${this.isEdit ? 'actualizado' : 'creado'} exitosamente`,
            'Cerrar',
            { duration: 3000 }
          );
          this.router.navigate(['/admin/eventos']);
        },
        error: () => {
          this.loading = false;
          this.snackBar.open('Error al guardar el evento', 'Cerrar', { duration: 5000 });
        }
      });
    }
  }
}

