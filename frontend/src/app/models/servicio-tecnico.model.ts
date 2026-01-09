export interface ServicioTecnico {
  id?: number;
  nombre: string;
  categoria: 'sonido' | 'iluminacion' | 'pantallas' | 'energia' | 'personal_tecnico' | 'equipamiento' | 'otro';
  descripcion?: string;
  unidad_medida: 'horas' | 'dias' | 'unidad' | 'metros' | 'kilovatios' | 'personas';
  precio_base?: number;
  activo?: boolean;
}

export interface ServicioTecnicoResponse {
  servicios: ServicioTecnico[];
  total: number;
  page: number;
  totalPages: number;
}

