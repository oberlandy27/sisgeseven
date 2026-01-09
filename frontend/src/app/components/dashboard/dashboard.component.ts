import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { EventoService } from '../../services/evento.service';
import { ProveedorService } from '../../services/proveedor.service';
import { CotizacionService } from '../../services/cotizacion.service';
import { ContratoService } from '../../services/contrato.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private eventoService = inject(EventoService);
  private proveedorService = inject(ProveedorService);
  private cotizacionService = inject(CotizacionService);
  private contratoService = inject(ContratoService);

  stats = {
    eventos: 0,
    proveedores: 0,
    cotizaciones: 0,
    contratos: 0
  };

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.eventoService.obtenerEventos({ limit: 1 }).subscribe(res => {
      this.stats.eventos = res.total;
    });

    this.proveedorService.obtenerProveedores({ limit: 1 }).subscribe(res => {
      this.stats.proveedores = res.total;
    });

    this.cotizacionService.obtenerCotizaciones({ limit: 1 }).subscribe(res => {
      this.stats.cotizaciones = res.total;
    });

    this.contratoService.obtenerContratos({ limit: 1 }).subscribe(res => {
      this.stats.contratos = res.total;
    });
  }
}

