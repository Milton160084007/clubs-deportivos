import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Miembro } from '../models/miembro.model';

// Servicio para operaciones CRUD de miembros
@Injectable({
  providedIn: 'root'
})
export class MiembroService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost/clubs-deportivos-api/miembros';

  // Obtener todos los miembros
  getAll(): Observable<Miembro[]> {
    return this.http.get<Miembro[]>(this.apiUrl);
  }

  // Obtener un miembro por su ID
  getById(id: number): Observable<Miembro> {
    return this.http.get<Miembro>(`${this.apiUrl}/${id}`);
  }

  // Crear un nuevo miembro
  create(miembro: Miembro): Observable<Miembro> {
    return this.http.post<Miembro>(this.apiUrl, miembro);
  }

  // Actualizar un miembro existente
  update(id: number, miembro: Miembro): Observable<Miembro> {
    return this.http.put<Miembro>(`${this.apiUrl}/${id}`, miembro);
  }

  // Eliminar un miembro
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
