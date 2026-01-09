import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/public/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./components/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      {
        path: '',
        redirectTo: '/admin/dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'eventos',
        loadComponent: () => import('./components/eventos/eventos-list/eventos-list.component').then(m => m.EventosListComponent)
      },
      {
        path: 'eventos/nuevo',
        loadComponent: () => import('./components/eventos/evento-form/evento-form.component').then(m => m.EventoFormComponent)
      },
      {
        path: 'eventos/:id',
        loadComponent: () => import('./components/eventos/evento-form/evento-form.component').then(m => m.EventoFormComponent)
      },
      {
        path: 'proveedores',
        loadComponent: () => import('./components/proveedores/proveedores-list/proveedores-list.component').then(m => m.ProveedoresListComponent)
      },
      {
        path: 'proveedores/nuevo',
        loadComponent: () => import('./components/proveedores/proveedor-form/proveedor-form.component').then(m => m.ProveedorFormComponent)
      },
      {
        path: 'proveedores/:id',
        loadComponent: () => import('./components/proveedores/proveedor-form/proveedor-form.component').then(m => m.ProveedorFormComponent)
      },
      {
        path: 'servicios-tecnicos',
        loadComponent: () => import('./components/servicios-tecnicos/servicios-list/servicios-list.component').then(m => m.ServiciosListComponent)
      },
      {
        path: 'servicios-tecnicos/nuevo',
        loadComponent: () => import('./components/servicios-tecnicos/servicio-form/servicio-form.component').then(m => m.ServicioFormComponent)
      },
      {
        path: 'servicios-tecnicos/:id',
        loadComponent: () => import('./components/servicios-tecnicos/servicio-form/servicio-form.component').then(m => m.ServicioFormComponent)
      },
      {
        path: 'cotizaciones',
        loadComponent: () => import('./components/cotizaciones/cotizaciones-list/cotizaciones-list.component').then(m => m.CotizacionesListComponent)
      },
      {
        path: 'cotizaciones/nueva',
        loadComponent: () => import('./components/cotizaciones/cotizacion-form/cotizacion-form.component').then(m => m.CotizacionFormComponent)
      },
      {
        path: 'cotizaciones/:id',
        loadComponent: () => import('./components/cotizaciones/cotizacion-detail/cotizacion-detail.component').then(m => m.CotizacionDetailComponent)
      },
      {
        path: 'contratos',
        loadComponent: () => import('./components/contratos/contratos-list/contratos-list.component').then(m => m.ContratosListComponent)
      },
      {
        path: 'contratos/nuevo',
        loadComponent: () => import('./components/contratos/contrato-form/contrato-form.component').then(m => m.ContratoFormComponent)
      },
      {
        path: 'contratos/:id',
        loadComponent: () => import('./components/contratos/contrato-detail/contrato-detail.component').then(m => m.ContratoDetailComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
