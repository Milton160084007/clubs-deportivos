import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MiembroService } from '../../../services/miembro.service';
import { Miembro } from '../../../models/miembro.model';

// Componente de listado de miembros con búsqueda y acciones CRUD
@Component({
  selector: 'app-miembro-list',
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page animate-fade-in-up">
      <div class="page-header">
        <div>
          <h2 class="page-title">Miembros</h2>
          <p class="page-subtitle">Gestión de miembros registrados</p>
        </div>
        <a routerLink="/miembros/nuevo" class="btn btn-primary">
          <span class="material-icons">add</span>
          Nuevo Miembro
        </a>
      </div>

      <!-- Barra de búsqueda -->
      <div class="search-bar glass">
        <span class="material-icons search-icon">search</span>
        <input
          type="text"
          class="search-input"
          placeholder="Buscar por nombre, apellido o email..."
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
      } @else if (miembrosFiltrados.length === 0) {
        <div class="empty-state glass">
          <span class="material-icons">person</span>
          <p>{{ filtro ? 'No se encontraron resultados' : 'No hay miembros registrados' }}</p>
          @if (!filtro) {
            <a routerLink="/miembros/nuevo" class="btn btn-primary mt-2">Agregar primer miembro</a>
          }
        </div>
      } @else {
        <div class="table-container glass">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Club</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (miembro of miembrosFiltrados; track miembro.miembro_id) {
                <tr>
                  <td>
                    <div class="cell-with-icon">
                      <div class="cell-icon">
                        <span class="material-icons">person</span>
                      </div>
                      <div class="cell-info">
                        <span class="cell-name">{{ miembro.nombre }} {{ miembro.apellido }}</span>
                      </div>
                    </div>
                  </td>
                  <td>{{ miembro.email }}</td>
                  <td>{{ miembro.telefono }}</td>
                  <td>
                    <span class="badge">{{ miembro.nombre_club || 'Sin club' }}</span>
                  </td>
                  <td>
                    <div class="actions">
                      <a [routerLink]="['/miembros/editar', miembro.miembro_id]" class="btn btn-icon" title="Editar">
                        <span class="material-icons">edit</span>
                      </a>
                      <button class="btn btn-icon btn-delete" (click)="confirmarEliminar(miembro)" title="Eliminar">
                        <span class="material-icons">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <p class="results-count">Mostrando {{ miembrosFiltrados.length }} de {{ miembros.length }} miembros</p>
      }

      <!-- Modal de confirmación de eliminación -->
      @if (miembroAEliminar) {
        <div class="modal-overlay" (click)="miembroAEliminar = null">
          <div class="modal glass" (click)="$event.stopPropagation()">
            <div class="modal-icon">
              <span class="material-icons">warning</span>
            </div>
            <h3>¿Eliminar miembro?</h3>
            <p>Estás a punto de eliminar a <strong>{{ miembroAEliminar.nombre }} {{ miembroAEliminar.apellido }}</strong>. Esta acción no se puede deshacer.</p>
            <div class="modal-actions">
              <button class="btn btn-sm" style="background: rgba(255,255,255,0.08)" (click)="miembroAEliminar = null">Cancelar</button>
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
      background: linear-gradient(135deg, rgba(76, 175, 80, 0.2), rgba(46, 125, 50, 0.2));
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .cell-icon .material-icons {
      font-size: 18px;
      color: var(--success);
    }
    .cell-info {
      display: flex;
      flex-direction: column;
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
export class MiembroListComponent implements OnInit {
  private miembroService = inject(MiembroService);

  miembros: Miembro[] = [];
  filtro = '';
  loading = true;
  miembroAEliminar: Miembro | null = null;

  // Filtra los miembros según el texto de búsqueda
  get miembrosFiltrados(): Miembro[] {
    if (!this.filtro.trim()) return this.miembros;
    const termino = this.filtro.toLowerCase();
    return this.miembros.filter(m =>
      m.nombre.toLowerCase().includes(termino) ||
      m.apellido.toLowerCase().includes(termino) ||
      m.email.toLowerCase().includes(termino) ||
      (m.nombre_club || '').toLowerCase().includes(termino)
    );
  }

  ngOnInit(): void {
    this.cargarMiembros();
  }

  // Carga la lista de miembros desde el API
  private cargarMiembros(): void {
    this.loading = true;
    this.miembroService.getAll().subscribe({
      next: (data) => { this.miembros = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  // Muestra el modal de confirmación
  confirmarEliminar(miembro: Miembro): void {
    this.miembroAEliminar = miembro;
  }

  // Elimina el miembro seleccionado
  eliminar(): void {
    if (!this.miembroAEliminar?.miembro_id) return;
    this.miembroService.delete(this.miembroAEliminar.miembro_id).subscribe({
      next: () => {
        this.miembros = this.miembros.filter(m => m.miembro_id !== this.miembroAEliminar!.miembro_id);
        this.miembroAEliminar = null;
      },
      error: () => { this.miembroAEliminar = null; }
    });
  }
}
