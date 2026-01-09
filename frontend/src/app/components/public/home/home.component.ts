import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatGridListModule } from '@angular/material/grid-list';
import { PublicService } from '../../../services/public.service';
import { ServicioTecnico } from '../../../models/servicio-tecnico.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatGridListModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private publicService = inject(PublicService);

  servicios: ServicioTecnico[] = [];
  serviciosPorCategoria: { [key: string]: ServicioTecnico[] } = {};
  categorias = [
    { id: 'sonido', nombre: 'Sonido', icon: 'volume_up', color: '#2196F3' },
    { id: 'iluminacion', nombre: 'Iluminación', icon: 'lightbulb', color: '#FFC107' },
    { id: 'pantallas', nombre: 'Pantallas', icon: 'tv', color: '#9C27B0' },
    { id: 'energia', nombre: 'Energía', icon: 'bolt', color: '#F44336' },
    { id: 'personal_tecnico', nombre: 'Personal Técnico', icon: 'people', color: '#4CAF50' },
    { id: 'equipamiento', nombre: 'Equipamiento', icon: 'build', color: '#FF9800' }
  ];
  loading = false;

  ngOnInit(): void {
    this.cargarServicios();
  }

  cargarServicios(): void {
    this.loading = true;
    this.publicService.obtenerServiciosPublicos().subscribe({
      next: (response) => {
        this.servicios = response.servicios || [];
        this.organizarPorCategoria();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar servicios:', error);
        this.loading = false;
      }
    });
  }

  organizarPorCategoria(): void {
    this.serviciosPorCategoria = {};
    this.servicios.forEach(servicio => {
      if (!this.serviciosPorCategoria[servicio.categoria]) {
        this.serviciosPorCategoria[servicio.categoria] = [];
      }
      this.serviciosPorCategoria[servicio.categoria].push(servicio);
    });
  }

  getCategoriaInfo(categoriaId: string) {
    return this.categorias.find(c => c.id === categoriaId) || this.categorias[0];
  }

  formatearPrecio(precio: number | undefined): string {
    if (precio === undefined || precio === null) {
      return 'Consultar precio';
    }
    return new Intl.NumberFormat('es-DO', {
      style: 'currency',
      currency: 'DOP'
    }).format(precio);
  }
}

