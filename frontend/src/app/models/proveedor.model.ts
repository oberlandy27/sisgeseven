export interface Proveedor {
  id?: number;
  nombre_empresa: string;
  contacto_nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  servicios_ofrecidos?: string[];
  calificacion?: number;
  experiencia_anos?: number;
  activo?: boolean;
  notas?: string;
}

export interface ProveedorResponse {
  proveedores: Proveedor[];
  total: number;
  page: number;
  totalPages: number;
}

