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
import { FormsModule } from '@angular/forms';
import { EventoService } from '../../../services/evento.service';
import { Evento } from '../../../models/evento.model';

@Component({
  selector: 'app-eventos-list',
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
    FormsModule
  ],
  templateUrl: './eventos-list.component.html',
  styleUrl: './eventos-list.component.scss'
})
export class EventosListComponent implements OnInit, OnDestroy {
  private eventoService = inject(EventoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  displayedColumns: string[] = ['nombre', 'tipo_evento', 'fecha_inicio', 'ubicacion', 'estado', 'acciones'];
  eventos: Evento[] = [];
  total = 0;
  page = 1;
  pageSize = 10;
  loading = false;

  filtros = {
    estado: '',
    tipo_evento: ''
  };

  tiposEvento = ['concierto', 'conferencia', 'festival', 'deportivo', 'corporativo', 'otro'];
  estados = ['planificacion', 'cotizacion', 'contratado', 'en_curso', 'completado', 'cancelado'];

  ngOnInit(): void {
    // Cargar datos iniciales siempre
    this.cargarEventos();

    // Recargar cuando se navega a esta ruta (desde otras rutas)
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        // Verificar si la URL actual es exactamente la de eventos (sin ID)
        const url = event.urlAfterRedirects || event.url;
        if (url === '/admin/eventos' || (url.startsWith('/admin/eventos') && !url.match(/\/admin\/eventos\/\d+/))) {
          // Pequeño delay para asegurar que el componente esté completamente inicializado
          setTimeout(() => {
            this.cargarEventos();
          }, 100);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  cargarEventos(): void {
    this.loading = true;
    const params: any = {
      page: this.page,
      limit: this.pageSize
    };

    if (this.filtros.estado) params.estado = this.filtros.estado;
    if (this.filtros.tipo_evento) params.tipo_evento = this.filtros.tipo_evento;

    this.eventoService.obtenerEventos(params).subscribe({
      next: (response) => {
        if (response && response.eventos) {
          this.eventos = response.eventos;
          this.total = response.total;
        } else {
          this.eventos = [];
          this.total = 0;
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar eventos:', error);
        this.eventos = [];
        this.total = 0;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.cargarEventos();
  }

  aplicarFiltros(): void {
    this.page = 1;
    this.cargarEventos();
  }

  limpiarFiltros(): void {
    this.filtros = { estado: '', tipo_evento: '' };
    this.aplicarFiltros();
  }

  eliminarEvento(id: number): void {
    if (confirm('¿Estás seguro de eliminar este evento?')) {
      this.eventoService.eliminarEvento(id).subscribe({
        next: () => {
          this.cargarEventos();
        }
      });
    }
  }

  getEstadoColor(estado: string): string {
    const colores: { [key: string]: string } = {
      planificacion: 'primary',
      cotizacion: 'accent',
      contratado: 'primary',
      en_curso: 'accent',
      completado: 'primary',
      cancelado: 'warn'
    };
    return colores[estado] || 'primary';
  }
}

