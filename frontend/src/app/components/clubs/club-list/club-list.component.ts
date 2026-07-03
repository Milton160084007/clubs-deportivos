import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClubService } from '../../../services/club.service';
import { Club } from '../../../models/club.model';

// Componente de listado de clubes con búsqueda y acciones CRUD
@Component({
  selector: 'app-club-list',
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page animate-fade-in-up">
      <div class="page-header">
        <div>
          <h2 class="page-title">Clubes Deportivos</h2>
          <p class="page-subtitle">Gestión de clubes registrados</p>
        </div>
        <a routerLink="/clubes/nuevo" class="btn btn-primary">
          <span class="material-icons">add</span>
          Nuevo Club
        </a>
      </div>

      <!-- Barra de búsqueda -->
      <div class="search-bar glass">
        <span class="material-icons search-icon">search</span>
        <input
          type="text"
          class="search-input"
          placeholder="Buscar por nombre, deporte o ubicación..."
          [(ngModel)]="filtro"
        />
        @if (filtro) {
          <button class="btn-icon" (click)="filtro = ''">
            <span class="material-icons">close</span>
          </button>
        }
      </div>

      <!-- Contenido -->
      @if (loading) {
        <div class="loading-spinner"></div>
      } @else if (clubesFiltrados.length === 0) {
        <div class="empty-state glass">
          <span class="material-icons">groups</span>
          <p>{{ filtro ? 'No se encontraron resultados' : 'No hay clubes registrados' }}</p>
          @if (!filtro) {
            <a routerLink="/clubes/nuevo" class="btn btn-primary mt-2">Crear primer club</a>
          }
        </div>
      } @else {
        <div class="table-container glass">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Deporte</th>
                <th>Ubicación</th>
                <th>Fecha Fundación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (club of clubesFiltrados; track club.club_id) {
                <tr>
                  <td>
                    <div class="cell-with-icon">
                      <div class="cell-icon">
                        <span class="material-icons">groups</span>
                      </div>
                      <span class="cell-name">{{ club.nombre }}</span>
                    </div>
                  </td>
                  <td><span class="badge">{{ club.deporte }}</span></td>
                  <td>{{ club.ubicacion }}</td>
                  <td>{{ club.fecha_fundacion }}</td>
                  <td>
                    <div class="actions">
                      <a [routerLink]="['/clubes/editar', club.club_id]" class="btn btn-icon" title="Editar">
                        <span class="material-icons">edit</span>
                      </a>
                      <button class="btn btn-icon btn-delete" (click)="confirmarEliminar(club)" title="Eliminar">
                        <span class="material-icons">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <p class="results-count">Mostrando {{ clubesFiltrados.length }} de {{ clubes.length }} clubes</p>
      }

      <!-- Modal de confirmación de eliminación -->
      @if (clubAEliminar) {
        <div class="modal-overlay" (click)="clubAEliminar = null">
          <div class="modal glass" (click)="$event.stopPropagation()">
            <div class="modal-icon">
              <span class="material-icons">warning</span>
            </div>
            <h3>¿Eliminar club?</h3>
            <p>Estás a punto de eliminar <strong>{{ clubAEliminar.nombre }}</strong>. Esta acción no se puede deshacer.</p>
            <div class="modal-actions">
              <button class="btn btn-sm" style="background: rgba(255,255,255,0.08)" (click)="clubAEliminar = null">Cancelar</button>
              <button class="btn btn-sm btn-danger" (click)="eliminar()">Eliminar</button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 16px;
    }
    .page-title {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .page-subtitle {
      color: var(--text-secondary);
      font-size: 14px;
    }

    /* Barra de búsqueda */
    .search-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 16px;
      margin-bottom: 24px;
    }
    .search-icon {
      color: var(--text-secondary);
      font-size: 20px;
    }
    .search-input {
      flex: 1;
      padding: 12px 0;
      background: transparent;
      border: none;
      color: var(--text-primary);
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      outline: none;
    }
    .search-input::placeholder {
      color: rgba(160, 160, 176, 0.5);
    }

    /* Tabla */
    .table-container {
      padding: 8px;
      overflow-x: auto;
    }

    .cell-with-icon {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .cell-icon {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2));
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .cell-icon .material-icons {
      font-size: 18px;
      color: var(--accent-start);
    }
    .cell-name {
      font-weight: 500;
    }

    .actions {
      display: flex;
      gap: 6px;
    }
    .btn-delete:hover {
      background: rgba(244, 67, 54, 0.15) !important;
      color: var(--danger) !important;
    }

    .results-count {
      text-align: right;
      font-size: 12px;
      color: var(--text-secondary);
      margin-top: 12px;
    }

    /* Modal de confirmación */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.2s ease;
    }
    .modal {
      padding: 32px;
      max-width: 420px;
      width: 90%;
      text-align: center;
      animation: fadeInUp 0.3s ease;
    }
    .modal-icon {
      margin-bottom: 16px;
    }
    .modal-icon .material-icons {
      font-size: 48px;
      color: var(--warning);
    }
    .modal h3 {
      font-size: 18px;
      margin-bottom: 8px;
    }
    .modal p {
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 24px;
    }
    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: center;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ClubListComponent implements OnInit {
  private clubService = inject(ClubService);

  clubes: Club[] = [];
  filtro = '';
  loading = true;
  clubAEliminar: Club | null = null;

  // Filtra los clubes según el texto de búsqueda
  get clubesFiltrados(): Club[] {
    if (!this.filtro.trim()) return this.clubes;
    const termino = this.filtro.toLowerCase();
    return this.clubes.filter(c =>
      c.nombre.toLowerCase().includes(termino) ||
      c.deporte.toLowerCase().includes(termino) ||
      c.ubicacion.toLowerCase().includes(termino)
    );
  }

  ngOnInit(): void {
    this.cargarClubes();
  }

  // Carga la lista de clubes desde el API
  private cargarClubes(): void {
    this.loading = true;
    this.clubService.getAll().subscribe({
      next: (data) => { this.clubes = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  // Muestra el modal de confirmación
  confirmarEliminar(club: Club): void {
    this.clubAEliminar = club;
  }

  // Elimina el club seleccionado
  eliminar(): void {
    if (!this.clubAEliminar?.club_id) return;
    this.clubService.delete(this.clubAEliminar.club_id).subscribe({
      next: () => {
        this.clubes = this.clubes.filter(c => c.club_id !== this.clubAEliminar!.club_id);
        this.clubAEliminar = null;
      },
      error: () => { this.clubAEliminar = null; }
    });
  }
}
