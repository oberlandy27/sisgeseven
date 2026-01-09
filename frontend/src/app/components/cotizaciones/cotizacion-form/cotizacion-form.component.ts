import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CotizacionService } from '../../../services/cotizacion.service';
import { EventoService } from '../../../services/evento.service';
import { ProveedorService } from '../../../services/proveedor.service';
import { ServicioTecnicoService } from '../../../services/servicio-tecnico.service';
import { CotizacionRequest, ItemCotizacion } from '../../../models/cotizacion.model';
import { Evento } from '../../../models/evento.model';
import { Proveedor } from '../../../models/proveedor.model';
import { ServicioTecnico } from '../../../models/servicio-tecnico.model';

@Component({
  selector: 'app-cotizacion-form',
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
    MatTableModule,
    MatSnackBarModule
  ],
  templateUrl: './cotizacion-form.component.html',
  styleUrl: './cotizacion-form.component.scss'
})
export class CotizacionFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private cotizacionService = inject(CotizacionService);
  private eventoService = inject(EventoService);
  private proveedorService = inject(ProveedorService);
  private servicioTecnicoService = inject(ServicioTecnicoService);
  private snackBar = inject(MatSnackBar);

  cotizacionForm: FormGroup;
  itemsFormArray: FormArray;
  loading = false;

  eventos: Evento[] = [];
  proveedores: Proveedor[] = [];
  servicios: ServicioTecnico[] = [];

  displayedColumns: string[] = ['servicio', 'cantidad', 'precio_unitario', 'subtotal', 'acciones'];

  constructor() {
    this.itemsFormArray = this.fb.array([]);
    this.cotizacionForm = this.fb.group({
      evento_id: ['', Validators.required],
      proveedor_id: ['', Validators.required],
      fecha_vencimiento: [''],
      notas: [''],
      items: this.itemsFormArray
    });
  }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.eventoService.obtenerEventos({ limit: 1000 }).subscribe(res => {
      this.eventos = res.eventos;
    });

    this.proveedorService.obtenerProveedores({ limit: 1000 }).subscribe(res => {
      this.proveedores = res.proveedores;
    });

    this.servicioTecnicoService.obtenerServicios({ limit: 1000 }).subscribe(res => {
      this.servicios = res.servicios;
    });
  }

  agregarItem(): void {
    const itemForm = this.fb.group({
      servicio_tecnico_id: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(0.01)]],
      precio_unitario: [0, [Validators.required, Validators.min(0)]],
      descripcion: ['']
    });

    itemForm.valueChanges.subscribe(() => {
      this.calcularSubtotal(itemForm);
    });

    this.itemsFormArray.push(itemForm);
  }

  eliminarItem(index: number): void {
    this.itemsFormArray.removeAt(index);
  }

  calcularSubtotal(itemForm: FormGroup): void {
    const cantidad = itemForm.get('cantidad')?.value || 0;
    const precio = itemForm.get('precio_unitario')?.value || 0;
    const subtotal = cantidad * precio;
    // No actualizamos el subtotal en el form, se calcula en el backend
  }

  getSubtotal(itemForm: FormGroup): number {
    const cantidad = itemForm.get('cantidad')?.value || 0;
    const precio = itemForm.get('precio_unitario')?.value || 0;
    return cantidad * precio;
  }

  getTotal(): number {
    return this.itemsFormArray.controls.reduce((total, control) => {
      return total + this.getSubtotal(control as FormGroup);
    }, 0);
  }

  getServicioNombre(servicioId: number): string {
    const servicio = this.servicios.find(s => s.id === servicioId);
    return servicio ? servicio.nombre : '';
  }

  onSubmit(): void {
    if (this.cotizacionForm.valid && this.itemsFormArray.length > 0) {
      this.loading = true;
      const formValue = this.cotizacionForm.value;
      
      const cotizacionData: CotizacionRequest = {
        evento_id: formValue.evento_id,
        proveedor_id: formValue.proveedor_id,
        fecha_vencimiento: formValue.fecha_vencimiento ? new Date(formValue.fecha_vencimiento).toISOString() : undefined,
        notas: formValue.notas,
        items: formValue.items.map((item: any) => ({
          servicio_tecnico_id: item.servicio_tecnico_id,
          cantidad: parseFloat(item.cantidad),
          precio_unitario: parseFloat(item.precio_unitario),
          descripcion: item.descripcion
        }))
      };

      this.cotizacionService.crearCotizacion(cotizacionData).subscribe({
        next: () => {
          this.snackBar.open('Cotización creada exitosamente', 'Cerrar', { duration: 3000 });
          this.router.navigate(['/admin/cotizaciones']);
        },
        error: () => {
          this.loading = false;
          this.snackBar.open('Error al crear la cotización', 'Cerrar', { duration: 5000 });
        }
      });
    }
  }
}
