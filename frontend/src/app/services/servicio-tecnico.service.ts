import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ServicioTecnico, ServicioTecnicoResponse } from '../models/servicio-tecnico.model';

@Injectable({
  providedIn: 'root'
})
export class ServicioTecnicoService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  obtenerServicios(params?: any): Observable<ServicioTecnicoResponse> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key].toString());
        }
      });
    }
    return this.http.get<ServicioTecnicoResponse>(`${this.apiUrl}/servicios-tecnicos`, { params: httpParams });
  }

  obtenerServicio(id: number): Observable<ServicioTecnico> {
    return this.http.get<ServicioTecnico>(`${this.apiUrl}/servicios-tecnicos/${id}`);
  }

  crearServicio(servicio: ServicioTecnico): Observable<ServicioTecnico> {
    return this.http.post<ServicioTecnico>(`${this.apiUrl}/servicios-tecnicos`, servicio);
  }

  actualizarServicio(id: number, servicio: Partial<ServicioTecnico>): Observable<ServicioTecnico> {
    return this.http.put<ServicioTecnico>(`${this.apiUrl}/servicios-tecnicos/${id}`, servicio);
  }

  eliminarServicio(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/servicios-tecnicos/${id}`);
  }
}

