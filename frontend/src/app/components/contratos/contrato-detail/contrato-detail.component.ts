import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ContratoService } from '../../../services/contrato.service';
import { Contrato } from '../../../models/contrato.model';

@Component({
  selector: 'app-contrato-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSnackBarModule
  ],
  templateUrl: './contrato-detail.component.html',
  styleUrl: './contrato-detail.component.scss'
})
export class ContratoDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private contratoService = inject(ContratoService);
  private snackBar = inject(MatSnackBar);

  contrato?: Contrato;
  loading = false;

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.cargarContrato(id);
    }
  }

  cargarContrato(id: number): void {
    this.loading = true;
    this.contratoService.obtenerContrato(id).subscribe({
      next: (contrato) => {
        this.contrato = contrato;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Error al cargar el contrato', 'Cerrar', { duration: 5000 });
      }
    });
  }

  getEstadoColor(estado: string): string {
    const colores: { [key: string]: string } = {
      firmado: 'primary',
      en_proceso: 'accent',
      completado: 'primary',
      cancelado: 'warn'
    };
    return colores[estado] || 'primary';
  }
}
