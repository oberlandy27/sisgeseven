import { Component, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, takeUntil } from 'rxjs';
import { Subject } from 'rxjs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { FormsModule } from '@angular/forms';
import { CotizacionService } from '../../../services/cotizacion.service';
import { Cotizacion } from '../../../models/cotizacion.model';

@Component({
  selector: 'app-cotizaciones-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatChipsModule,
    FormsModule
  ],
  templateUrl: './cotizaciones-list.component.html',
  styleUrl: './cotizaciones-list.component.scss'
})
export class CotizacionesListComponent implements OnInit, OnDestroy {
  private cotizacionService = inject(CotizacionService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  displayedColumns: string[] = ['numero_cotizacion', 'evento', 'proveedor', 'fecha_emision', 'total', 'estado', 'acciones'];
  cotizaciones: Cotizacion[] = [];
  total = 0;
  page = 1;
  pageSize = 10;
  loading = false;

  filtros = {
    estado: '',
    evento_id: '',
    proveedor_id: ''
  };

  estados = ['pendiente', 'enviada', 'aceptada', 'rechazada', 'vencida'];

  ngOnInit(): void {
    // Cargar datos iniciales siempre
    this.cargarCotizaciones();

    // Recargar cuando se navega a esta ruta (desde otras rutas)
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        // Verificar si la URL actual es exactamente la de cotizaciones (sin ID)
        const url = event.urlAfterRedirects || event.url;
        if (url === '/admin/cotizaciones' || (url.startsWith('/admin/cotizaciones') && !url.match(/\/admin\/cotizaciones\/\d+/))) {
          // Pequeño delay para asegurar que el componente esté completamente inicializado
          setTimeout(() => {
            this.cargarCotizaciones();
          }, 100);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  cargarCotizaciones(): void {
    this.loading = true;
    const params: any = {
      page: this.page,
      limit: this.pageSize
    };

    if (this.filtros.estado) params.estado = this.filtros.estado;
    if (this.filtros.evento_id) params.evento_id = this.filtros.evento_id;
    if (this.filtros.proveedor_id) params.proveedor_id = this.filtros.proveedor_id;

    this.cotizacionService.obtenerCotizaciones(params).subscribe({
      next: (response) => {
        if (response && response.cotizaciones) {
          this.cotizaciones = response.cotizaciones;
          this.total = response.total;
        } else {
          this.cotizaciones = [];
          this.total = 0;
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar cotizaciones:', error);
        this.cotizaciones = [];
        this.total = 0;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.cargarCotizaciones();
  }

  aplicarFiltros(): void {
    this.page = 1;
    this.cargarCotizaciones();
  }

  limpiarFiltros(): void {
    this.filtros = { estado: '', evento_id: '', proveedor_id: '' };
    this.aplicarFiltros();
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
