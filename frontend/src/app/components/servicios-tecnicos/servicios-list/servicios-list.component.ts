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
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { ServicioTecnicoService } from '../../../services/servicio-tecnico.service';
import { ServicioTecnico } from '../../../models/servicio-tecnico.model';

@Component({
  selector: 'app-servicios-list',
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
    MatCheckboxModule,
    FormsModule
  ],
  templateUrl: './servicios-list.component.html',
  styleUrl: './servicios-list.component.scss'
})
export class ServiciosListComponent implements OnInit, OnDestroy {
  private servicioTecnicoService = inject(ServicioTecnicoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  displayedColumns: string[] = ['nombre', 'categoria', 'unidad_medida', 'precio_base', 'activo', 'acciones'];
  servicios: ServicioTecnico[] = [];
  total = 0;
  page = 1;
  pageSize = 10;
  loading = false;

  filtros = {
    categoria: '',
    activo: ''
  };

  categorias = ['sonido', 'iluminacion', 'pantallas', 'energia', 'personal_tecnico', 'equipamiento', 'otro'];

  ngOnInit(): void {
    // Cargar datos iniciales siempre
    this.cargarServicios();

    // Recargar cuando se navega a esta ruta (desde otras rutas)
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        // Verificar si la URL actual es exactamente la de servicios técnicos (sin ID)
        const url = event.urlAfterRedirects || event.url;
        if (url === '/admin/servicios-tecnicos' || (url.startsWith('/admin/servicios-tecnicos') && !url.match(/\/admin\/servicios-tecnicos\/\d+/))) {
          // Pequeño delay para asegurar que el componente esté completamente inicializado
          setTimeout(() => {
            this.cargarServicios();
          }, 100);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  cargarServicios(): void {
    this.loading = true;
    const params: any = {
      page: this.page,
      limit: this.pageSize
    };

    if (this.filtros.categoria) params.categoria = this.filtros.categoria;
    if (this.filtros.activo) params.activo = this.filtros.activo;

    this.servicioTecnicoService.obtenerServicios(params).subscribe({
      next: (response) => {
        if (response && response.servicios) {
          this.servicios = response.servicios;
          this.total = response.total;
        } else {
          this.servicios = [];
          this.total = 0;
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar servicios:', error);
        this.servicios = [];
        this.total = 0;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.cargarServicios();
  }

  aplicarFiltros(): void {
    this.page = 1;
    this.cargarServicios();
  }

  limpiarFiltros(): void {
    this.filtros = { categoria: '', activo: '' };
    this.aplicarFiltros();
  }

  eliminarServicio(id: number): void {
    if (confirm('¿Estás seguro de desactivar este servicio técnico?')) {
      this.servicioTecnicoService.eliminarServicio(id).subscribe({
        next: () => {
          this.cargarServicios();
        }
      });
    }
  }

  getCategoriaColor(categoria: string): string {
    const colores: { [key: string]: string } = {
      sonido: 'primary',
      iluminacion: 'accent',
      pantallas: 'primary',
      energia: 'warn',
      personal_tecnico: 'accent',
      equipamiento: 'primary',
      otro: ''
    };
    return colores[categoria] || '';
  }
}
