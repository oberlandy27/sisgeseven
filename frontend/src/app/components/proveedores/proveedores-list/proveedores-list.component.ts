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
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { ProveedorService } from '../../../services/proveedor.service';
import { Proveedor } from '../../../models/proveedor.model';

@Component({
  selector: 'app-proveedores-list',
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
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatCheckboxModule,
    FormsModule
  ],
  templateUrl: './proveedores-list.component.html',
  styleUrl: './proveedores-list.component.scss'
})
export class ProveedoresListComponent implements OnInit, OnDestroy {
  private proveedorService = inject(ProveedorService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  displayedColumns: string[] = ['nombre_empresa', 'contacto_nombre', 'email', 'telefono', 'servicios_ofrecidos', 'calificacion', 'activo', 'acciones'];
  proveedores: Proveedor[] = [];
  total = 0;
  page = 1;
  pageSize = 10;
  loading = false;

  filtros = {
    activo: '',
    categoria_servicio: ''
  };

  categoriasServicio = ['sonido', 'iluminacion', 'pantallas', 'energia', 'personal_tecnico', 'equipamiento', 'otro'];

  ngOnInit(): void {
    // Cargar datos iniciales siempre
    this.cargarProveedores();

    // Recargar cuando se navega a esta ruta (desde otras rutas)
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        // Verificar si la URL actual es exactamente la de proveedores (sin ID)
        const url = event.urlAfterRedirects || event.url;
        if (url === '/admin/proveedores' || (url.startsWith('/admin/proveedores') && !url.match(/\/admin\/proveedores\/\d+/))) {
          // Pequeño delay para asegurar que el componente esté completamente inicializado
          setTimeout(() => {
            this.cargarProveedores();
          }, 100);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  cargarProveedores(): void {
    this.loading = true;
    const params: any = {
      page: this.page,
      limit: this.pageSize
    };

    if (this.filtros.activo) params.activo = this.filtros.activo;
    if (this.filtros.categoria_servicio) params.categoria_servicio = this.filtros.categoria_servicio;

    this.proveedorService.obtenerProveedores(params).subscribe({
      next: (response) => {
        if (response && response.proveedores) {
          this.proveedores = response.proveedores;
          this.total = response.total;
        } else {
          this.proveedores = [];
          this.total = 0;
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar proveedores:', error);
        this.proveedores = [];
        this.total = 0;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.cargarProveedores();
  }

  aplicarFiltros(): void {
    this.page = 1;
    this.cargarProveedores();
  }

  limpiarFiltros(): void {
    this.filtros = { activo: '', categoria_servicio: '' };
    this.aplicarFiltros();
  }

  eliminarProveedor(id: number): void {
    if (confirm('¿Estás seguro de desactivar este proveedor?')) {
      this.proveedorService.eliminarProveedor(id).subscribe({
        next: () => {
          this.cargarProveedores();
        }
      });
    }
  }

  getServiciosDisplay(servicios: string[] | undefined): string {
    if (!servicios || servicios.length === 0) return '-';
    return servicios.slice(0, 2).join(', ') + (servicios.length > 2 ? '...' : '');
  }
}
