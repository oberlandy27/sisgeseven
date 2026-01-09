import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CotizacionService } from '../../../services/cotizacion.service';
import { Cotizacion } from '../../../models/cotizacion.model';

@Component({
  selector: 'app-cotizacion-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatSnackBarModule
  ],
  templateUrl: './cotizacion-detail.component.html',
  styleUrl: './cotizacion-detail.component.scss'
})
export class CotizacionDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cotizacionService = inject(CotizacionService);
  private snackBar = inject(MatSnackBar);

  cotizacion?: Cotizacion;
  loading = false;

  displayedColumns: string[] = ['servicio', 'cantidad', 'precio_unitario', 'subtotal'];

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.cargarCotizacion(id);
    }
  }

  cargarCotizacion(id: number): void {
    this.loading = true;
    this.cotizacionService.obtenerCotizacion(id).subscribe({
      next: (cotizacion) => {
        this.cotizacion = cotizacion;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Error al cargar la cotización', 'Cerrar', { duration: 5000 });
      }
    });
  }

  aceptarCotizacion(): void {
    if (this.cotizacion?.id && confirm('¿Estás seguro de aceptar esta cotización?')) {
      this.cotizacionService.aceptarCotizacion(this.cotizacion.id).subscribe({
        next: () => {
          this.snackBar.open('Cotización aceptada exitosamente', 'Cerrar', { duration: 3000 });
          this.cargarCotizacion(this.cotizacion!.id!);
        },
        error: () => {
          this.snackBar.open('Error al aceptar la cotización', 'Cerrar', { duration: 5000 });
        }
      });
    }
  }

  getEstadoColor(estado: string): string {
    const colores: { [key: string]: string } = {
      pendiente: 'primary',
      enviada: 'accent',
      aceptada: 'primary',
      rechazada: 'warn',
      vencida: 'warn'
    };
    return colores[estado] || 'primary';
  }
}
