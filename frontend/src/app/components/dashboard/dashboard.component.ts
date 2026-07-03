import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClubService } from '../../services/club.service';
import { MiembroService } from '../../services/miembro.service';
import { Club } from '../../models/club.model';
import { Miembro } from '../../models/miembro.model';

// Componente del dashboard principal con estadísticas y datos recientes
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard animate-fade-in-up">
      <h2 class="page-title">Dashboard</h2>
      <p class="page-subtitle">Resumen general del sistema</p>

      <!-- Tarjetas de estadísticas -->
      <div class="stats-grid">
        <div class="stat-card glass">
          <div class="stat-icon clubs-icon">
            <span class="material-icons">groups</span>
          </div>
          <div class="stat-info">
            <span class="stat-number">{{ totalClubes }}</span>
            <span class="stat-label">Total Clubes</span>
          </div>
        </div>

        <div class="stat-card glass">
          <div class="stat-icon members-icon">
            <span class="material-icons">person</span>
          </div>
          <div class="stat-info">
            <span class="stat-number">{{ totalMiembros }}</span>
            <span class="stat-label">Total Miembros</span>
          </div>
        </div>

        <div class="stat-card glass">
          <div class="stat-icon sports-icon">
            <span class="material-icons">sports_soccer</span>
          </div>
          <div class="stat-info">
            <span class="stat-number">{{ deportesUnicos }}</span>
            <span class="stat-label">Deportes</span>
          </div>
        </div>
      </div>

      <!-- Secciones de datos recientes -->
      <div class="recent-grid">
        <!-- Clubes recientes -->
        <div class="recent-section glass">
          <div class="section-header">
            <h3>Clubes Recientes</h3>
            <a routerLink="/clubes" class="btn btn-sm btn-primary">Ver todos</a>
          </div>

          @if (loading) {
            <div class="loading-spinner"></div>
          } @else if (recentClubes.length === 0) {
            <div class="empty-state">
              <span class="material-icons">groups</span>
              <p>No hay clubes registrados</p>
            </div>
          } @else {
            <div class="recent-list">
              @for (club of recentClubes; track club.club_id) {
                <div class="recent-item">
                  <div class="item-avatar clubs-bg">
                    <span class="material-icons">groups</span>
                  </div>
                  <div class="item-info">
                    <span class="item-name">{{ club.nombre }}</span>
                    <span class="item-detail">{{ club.deporte }} · {{ club.ubicacion }}</span>
                  </div>
                  <span class="badge">{{ club.deporte }}</span>
                </div>
              }
            </div>
          }
        </div>

        <!-- Miembros recientes -->
        <div class="recent-section glass">
          <div class="section-header">
            <h3>Miembros Recientes</h3>
            <a routerLink="/miembros" class="btn btn-sm btn-primary">Ver todos</a>
          </div>

          @if (loading) {
            <div class="loading-spinner"></div>
          } @else if (recentMiembros.length === 0) {
            <div class="empty-state">
              <span class="material-icons">person</span>
              <p>No hay miembros registrados</p>
            </div>
          } @else {
            <div class="recent-list">
              @for (miembro of recentMiembros; track miembro.miembro_id) {
                <div class="recent-item">
                  <div class="item-avatar members-bg">
                    <span class="material-icons">person</span>
                  </div>
                  <div class="item-info">
                    <span class="item-name">{{ miembro.nombre }} {{ miembro.apellido }}</span>
                    <span class="item-detail">{{ miembro.email }}</span>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-title {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .page-subtitle {
      color: var(--text-secondary);
      font-size: 14px;
      margin-bottom: 32px;
    }

    /* Grid de tarjetas de estadísticas */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }

    .stat-card {
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    }

    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .stat-icon .material-icons {
      font-size: 28px;
      color: #fff;
    }
    .clubs-icon {
      background: linear-gradient(135deg, var(--accent-start), var(--accent-end));
    }
    .members-icon {
      background: linear-gradient(135deg, #4caf50, #2e7d32);
    }
    .sports-icon {
      background: linear-gradient(135deg, #ff9800, #e65100);
    }

    .stat-info {
      display: flex;
      flex-direction: column;
    }
    .stat-number {
      font-size: 32px;
      font-weight: 700;
      line-height: 1;
    }
    .stat-label {
      font-size: 13px;
      color: var(--text-secondary);
      margin-top: 4px;
    }

    /* Grid de secciones recientes */
    .recent-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
      gap: 20px;
    }

    .recent-section {
      padding: 24px;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    .section-header h3 {
      font-size: 16px;
      font-weight: 600;
    }

    /* Lista de elementos recientes */
    .recent-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .recent-item {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px;
      border-radius: 12px;
      transition: background 0.2s ease;
    }
    .recent-item:hover {
      background: rgba(255, 255, 255, 0.04);
    }

    .item-avatar {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .item-avatar .material-icons {
      font-size: 20px;
      color: #fff;
    }
    .clubs-bg {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3));
    }
    .members-bg {
      background: linear-gradient(135deg, rgba(76, 175, 80, 0.3), rgba(46, 125, 50, 0.3));
    }

    .item-info {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }
    .item-name {
      font-size: 14px;
      font-weight: 500;
    }
    .item-detail {
      font-size: 12px;
      color: var(--text-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    @media (max-width: 860px) {
      .recent-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  private clubService = inject(ClubService);
  private miembroService = inject(MiembroService);

  clubes: Club[] = [];
  miembros: Miembro[] = [];
  loading = true;

  // Propiedades calculadas
  get totalClubes(): number { return this.clubes.length; }
  get totalMiembros(): number { return this.miembros.length; }
  get deportesUnicos(): number {
    return new Set(this.clubes.map(c => c.deporte)).size;
  }
  get recentClubes(): Club[] { return this.clubes.slice(-3).reverse(); }
  get recentMiembros(): Miembro[] { return this.miembros.slice(-3).reverse(); }

  ngOnInit(): void {
    this.cargarDatos();
  }

  // Carga los datos iniciales del dashboard
  private cargarDatos(): void {
    this.loading = true;
    let cargados = 0;
    const verificarCarga = () => { if (++cargados >= 2) this.loading = false; };

    this.clubService.getAll().subscribe({
      next: (data) => { this.clubes = data; verificarCarga(); },
      error: () => { verificarCarga(); }
    });

    this.miembroService.getAll().subscribe({
      next: (data) => { this.miembros = data; verificarCarga(); },
      error: () => { verificarCarga(); }
    });
  }
}
