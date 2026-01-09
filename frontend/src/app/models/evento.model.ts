export interface Evento {
  id?: number;
  nombre: string;
  descripcion?: string;
  fecha_inicio: string;
  fecha_fin: string;
  ubicacion: string;
  capacidad_estimada?: number;
  tipo_evento: 'concierto' | 'conferencia' | 'festival' | 'deportivo' | 'corporativo' | 'otro';
  estado?: 'planificacion' | 'cotizacion' | 'contratado' | 'en_curso' | 'completado' | 'cancelado';
  presupuesto_estimado?: number;
  notas?: string;
  usuario_id?: number;
  usuario?: {
    id: number;
    nombre: string;
    email: string;
  };
}

export interface EventoResponse {
  eventos: Evento[];
  total: number;
  page: number;
  totalPages: number;
}

