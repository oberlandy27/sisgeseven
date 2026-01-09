import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ContratoService } from '../../../services/contrato.service';
import { CotizacionService } from '../../../services/cotizacion.service';
import { EventoService } from '../../../services/evento.service';
import { ProveedorService } from '../../../services/proveedor.service';
import { ContratoRequest } from '../../../models/contrato.model';
import { Evento } from '../../../models/evento.model';
import { Proveedor } from '../../../models/proveedor.model';
import { Cotizacion } from '../../../models/cotizacion.model';

@Component({
  selector: 'app-contrato-form',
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
  templateUrl: './contrato-form.component.html',
  styleUrl: './contrato-form.component.scss'
})
export class ContratoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private contratoService = inject(ContratoService);
  private cotizacionService = inject(CotizacionService);
  private eventoService = inject(EventoService);
  private proveedorService = inject(ProveedorService);
  private snackBar = inject(MatSnackBar);

  contratoForm: FormGroup;
  loading = false;

  eventos: Evento[] = [];
  proveedores: Proveedor[] = [];
  cotizaciones: Cotizacion[] = [];
  cotizacionSeleccionada?: Cotizacion;

  constructor() {
    this.contratoForm = this.fb.group({
      evento_id: ['', Validators.required],
      proveedor_id: ['', Validators.required],
      cotizacion_id: [''],
      fecha_inicio_servicio: ['', Validators.required],
      fecha_fin_servicio: ['', Validators.required],
      monto_total: ['', [Validators.required, Validators.min(0)]],
      condiciones_pago: [''],
      notas: ['']
    });
  }

  ngOnInit(): void {
    this.cargarDatos();
    this.setupCotizacionListener();
  }

  cargarDatos(): void {
    this.eventoService.obtenerEventos({ limit: 1000 }).subscribe(res => {
      this.eventos = res.eventos;
    });

    this.proveedorService.obtenerProveedores({ limit: 1000 }).subscribe(res => {
      this.proveedores = res.proveedores;
    });
  }

  setupCotizacionListener(): void {
    this.contratoForm.get('cotizacion_id')?.valueChanges.subscribe(cotizacionId => {
      if (cotizacionId) {
        this.cotizacionService.obtenerCotizacion(cotizacionId).subscribe({
          next: (cotizacion) => {
            this.cotizacionSeleccionada = cotizacion;
            this.contratoForm.patchValue({
              evento_id: cotizacion.evento_id,
              proveedor_id: cotizacion.proveedor_id,
              monto_total: cotizacion.total
            });
          }
        });
      } else {
        this.cotizacionSeleccionada = undefined;
      }
    });
  }

  cargarCotizacionesPorEvento(): void {
    const eventoId = this.contratoForm.get('evento_id')?.value;
    if (eventoId) {
      this.cotizacionService.obtenerCotizaciones({ evento_id: eventoId, estado: 'aceptada' }).subscribe({
        next: (response) => {
          this.cotizaciones = response.cotizaciones;
        }
      });
    }
  }

  onSubmit(): void {
    if (this.contratoForm.valid) {
      this.loading = true;
      const formValue = this.contratoForm.value;

      const contratoData: ContratoRequest = {
        evento_id: formValue.evento_id,
        proveedor_id: formValue.proveedor_id,
        cotizacion_id: formValue.cotizacion_id || undefined,
        fecha_inicio_servicio: new Date(formValue.fecha_inicio_servicio).toISOString(),
        fecha_fin_servicio: new Date(formValue.fecha_fin_servicio).toISOString(),
        monto_total: formValue.monto_total ? parseFloat(formValue.monto_total) : undefined,
        condiciones_pago: formValue.condiciones_pago,
        notas: formValue.notas
      };

      this.contratoService.crearContrato(contratoData).subscribe({
        next: () => {
          this.snackBar.open('Contrato creado exitosamente', 'Cerrar', { duration: 3000 });
          this.router.navigate(['/admin/contratos']);
        },
        error: () => {
          this.loading = false;
          this.snackBar.open('Error al crear el contrato', 'Cerrar', { duration: 5000 });
        }
      });
    }
  }
}
