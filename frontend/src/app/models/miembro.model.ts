// Interfaz que representa un miembro de un club deportivo
export interface Miembro {
  miembro_id?: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  club_id: number;
  nombre_club?: string; // Campo opcional, viene del JOIN con clubes
}
