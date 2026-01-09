export interface Contrato {
  id?: number;
  numero_contrato?: string;
  fecha_firma?: string;
  fecha_inicio_servicio: string;
  fecha_fin_servicio: string;
  monto_total: number;
  condiciones_pago?: string;
  estado?: 'firmado' | 'en_proceso' | 'completado' | 'cancelado';
  archivo_contrato?: string;
  notas?: string;
  evento_id: number;
  proveedor_id: number;
  evento?: any;
  proveedor?: any;
}

export interface ContratoRequest {
  evento_id: number;
  proveedor_id: number;
  cotizacion_id?: number;
  fecha_inicio_servicio: string;
  fecha_fin_servicio: string;
  monto_total?: number;
  condiciones_pago?: string;
  notas?: string;
}

export interface ContratoResponse {
  contratos: Contrato[];
  total: number;
  page: number;
  totalPages: number;
}

