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
import { ContratoService } from '../../../services/contrato.service';
import { Contrato } from '../../../models/contrato.model';

@Component({
  selector: 'app-contratos-list',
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
  templateUrl: './contratos-list.component.html',
  styleUrl: './contratos-list.component.scss'
})
export class ContratosListComponent implements OnInit, OnDestroy {
  private contratoService = inject(ContratoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  displayedColumns: string[] = ['numero_contrato', 'evento', 'proveedor', 'fecha_firma', 'monto_total', 'estado', 'acciones'];
  contratos: Contrato[] = [];
  total = 0;
  page = 1;
  pageSize = 10;
  loading = false;

  filtros = {
    estado: '',
    evento_id: '',
    proveedor_id: ''
  };

  estados = ['firmado', 'en_proceso', 'completado', 'cancelado'];

  ngOnInit(): void {
    // Cargar datos iniciales siempre
    this.cargarContratos();

    // Recargar cuando se navega a esta ruta (desde otras rutas)
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        // Verificar si la URL actual es exactamente la de contratos (sin ID)
        const url = event.urlAfterRedirects || event.url;
        if (url === '/admin/contratos' || (url.startsWith('/admin/contratos') && !url.match(/\/admin\/contratos\/\d+/))) {
          // Pequeño delay para asegurar que el componente esté completamente inicializado
          setTimeout(() => {
            this.cargarContratos();
          }, 100);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  cargarContratos(): void {
    this.loading = true;
    const params: any = {
      page: this.page,
      limit: this.pageSize
    };

    if (this.filtros.estado) params.estado = this.filtros.estado;
    if (this.filtros.evento_id) params.evento_id = this.filtros.evento_id;
    if (this.filtros.proveedor_id) params.proveedor_id = this.filtros.proveedor_id;

    this.contratoService.obtenerContratos(params).subscribe({
      next: (response) => {
        if (response && response.contratos) {
          this.contratos = response.contratos;
          this.total = response.total;
        } else {
          this.contratos = [];
          this.total = 0;
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar contratos:', error);
        this.contratos = [];
        this.total = 0;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.cargarContratos();
  }

  aplicarFiltros(): void {
    this.page = 1;
    this.cargarContratos();
  }

  limpiarFiltros(): void {
    this.filtros = { estado: '', evento_id: '', proveedor_id: '' };
    this.aplicarFiltros();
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
