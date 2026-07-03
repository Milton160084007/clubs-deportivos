import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Club } from '../models/club.model';

// Servicio para operaciones CRUD de clubes deportivos
@Injectable({
  providedIn: 'root'
})
export class ClubService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost/clubs-deportivos-api/clubes';

  // Obtener todos los clubes
  getAll(): Observable<Club[]> {
    return this.http.get<Club[]>(this.apiUrl);
  }

  // Obtener un club por su ID
  getById(id: number): Observable<Club> {
    return this.http.get<Club>(`${this.apiUrl}/${id}`);
  }

  // Crear un nuevo club
  create(club: Club): Observable<Club> {
    return this.http.post<Club>(this.apiUrl, club);
  }

  // Actualizar un club existente
  update(id: number, club: Club): Observable<Club> {
    return this.http.put<Club>(`${this.apiUrl}/${id}`, club);
  }

  // Eliminar un club
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
