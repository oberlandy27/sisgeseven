import { ServicioTecnico } from './servicio-tecnico.model';

export interface ItemCotizacion {
  id?: number;
  cantidad: number;
  precio_unitario: number;
  subtotal?: number;
  descripcion?: string;
  servicio_tecnico_id: number;
  servicio?: ServicioTecnico;
}

export interface Cotizacion {
  id?: number;
  numero_cotizacion?: string;
  fecha_emision?: string;
  fecha_vencimiento?: string;
  subtotal?: number;
  impuestos?: number;
  descuento?: number;
  total?: number;
  estado?: 'pendiente' | 'enviada' | 'aceptada' | 'rechazada' | 'vencida';
  notas?: string;
  evento_id: number;
  proveedor_id: number;
  evento?: any;
  proveedor?: any;
  items?: ItemCotizacion[];
}

export interface CotizacionRequest {
  evento_id: number;
  proveedor_id: number;
  fecha_vencimiento?: string;
  notas?: string;
  items: Omit<ItemCotizacion, 'id' | 'subtotal'>[];
}

export interface CotizacionResponse {
  cotizaciones: Cotizacion[];
  total: number;
  page: number;
  totalPages: number;
}

