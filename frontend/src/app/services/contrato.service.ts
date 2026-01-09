import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Contrato, ContratoRequest, ContratoResponse } from '../models/contrato.model';

@Injectable({
  providedIn: 'root'
})
export class ContratoService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  obtenerContratos(params?: any): Observable<ContratoResponse> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key].toString());
        }
      });
    }
    return this.http.get<ContratoResponse>(`${this.apiUrl}/contratos`, { params: httpParams });
  }

  obtenerContrato(id: number): Observable<Contrato> {
    return this.http.get<Contrato>(`${this.apiUrl}/contratos/${id}`);
  }

  crearContrato(contrato: ContratoRequest): Observable<Contrato> {
    return this.http.post<Contrato>(`${this.apiUrl}/contratos`, contrato);
  }

  actualizarContrato(id: number, contrato: Partial<Contrato>): Observable<Contrato> {
    return this.http.put<Contrato>(`${this.apiUrl}/contratos/${id}`, contrato);
  }
}

