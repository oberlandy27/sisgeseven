import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ServicioTecnico } from '../models/servicio-tecnico.model';

export interface ServiciosPublicosResponse {
  servicios: ServicioTecnico[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class PublicService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  obtenerServiciosPublicos(categoria?: string): Observable<ServiciosPublicosResponse> {
    let httpParams = new HttpParams();
    if (categoria) {
      httpParams = httpParams.set('categoria', categoria);
    }
    httpParams = httpParams.set('limit', '50');
    
    return this.http.get<ServiciosPublicosResponse>(`${this.apiUrl}/public/servicios-tecnicos`, { params: httpParams });
  }
}

