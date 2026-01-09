import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cotizacion, CotizacionRequest, CotizacionResponse } from '../models/cotizacion.model';

@Injectable({
  providedIn: 'root'
})
export class CotizacionService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  obtenerCotizaciones(params?: any): Observable<CotizacionResponse> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key].toString());
        }
      });
    }
    return this.http.get<CotizacionResponse>(`${this.apiUrl}/cotizaciones`, { params: httpParams });
  }

  obtenerCotizacion(id: number): Observable<Cotizacion> {
    return this.http.get<Cotizacion>(`${this.apiUrl}/cotizaciones/${id}`);
  }

  crearCotizacion(cotizacion: CotizacionRequest): Observable<Cotizacion> {
    return this.http.post<Cotizacion>(`${this.apiUrl}/cotizaciones`, cotizacion);
  }

  actualizarCotizacion(id: number, cotizacion: Partial<Cotizacion>): Observable<Cotizacion> {
    return this.http.put<Cotizacion>(`${this.apiUrl}/cotizaciones/${id}`, cotizacion);
  }

  aceptarCotizacion(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/cotizaciones/${id}/aceptar`, {});
  }
}

