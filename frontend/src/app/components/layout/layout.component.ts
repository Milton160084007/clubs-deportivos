import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

// Componente de layout principal con sidebar de navegación
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="layout">
      <!-- Sidebar de navegación -->
      <aside class="sidebar glass">
        <div class="sidebar-header">
          <span class="material-icons logo-icon">sports_soccer</span>
          <h1 class="logo-text">Clubs Deportivos</h1>
        </div>

        <nav class="nav-menu">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <span class="material-icons">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/clubes" routerLinkActive="active" class="nav-item">
            <span class="material-icons">groups</span>
            <span>Clubes</span>
          </a>
          <a routerLink="/miembros" routerLinkActive="active" class="nav-item">
            <span class="material-icons">person</span>
            <span>Miembros</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <p>© 2026 Clubs Deportivos</p>
        </div>
      </aside>

      <!-- Contenido principal -->
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .layout {
      display: flex;
      min-height: 100vh;
    }

    /* Sidebar con glassmorphism */
    .sidebar {
      width: 260px;
      min-height: 100vh;
      padding: 24px 16px;
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      z-index: 100;
      border-radius: 0;
      border-right: 1px solid var(--border-color);
      border-left: none;
      border-top: none;
      border-bottom: none;
      background: rgba(26, 26, 46, 0.85);
      backdrop-filter: blur(16px);
    }

    .sidebar-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 12px;
      margin-bottom: 32px;
    }

    .logo-icon {
      font-size: 32px;
      background: linear-gradient(135deg, var(--accent-start), var(--accent-end));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .logo-text {
      font-size: 18px;
      font-weight: 700;
      background: linear-gradient(135deg, var(--accent-start), var(--accent-end));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Menú de navegación */
    .nav-menu {
      display: flex;
      flex-direction: column;
      gap: 4px;
      flex: 1;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      text-decoration: none;
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      transition: all 0.25s ease;
    }

    .nav-item:hover {
      background: rgba(255, 255, 255, 0.06);
      color: var(--text-primary);
    }

    .nav-item.active {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(118, 75, 162, 0.15));
      color: #fff;
    }

    .nav-item.active .material-icons {
      color: var(--accent-start);
    }

    .nav-item .material-icons {
      font-size: 20px;
    }

    /* Footer del sidebar */
    .sidebar-footer {
      padding: 16px 12px;
      border-top: 1px solid var(--border-color);
    }

    .sidebar-footer p {
      font-size: 11px;
      color: var(--text-secondary);
      opacity: 0.6;
    }

    /* Contenido principal */
    .main-content {
      flex: 1;
      margin-left: 260px;
      padding: 32px;
      min-height: 100vh;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .sidebar {
        width: 70px;
        padding: 16px 8px;
      }
      .sidebar-header {
        justify-content: center;
      }
      .logo-text, .nav-item span:not(.material-icons), .sidebar-footer {
        display: none;
      }
      .nav-item {
        justify-content: center;
        padding: 12px;
      }
      .main-content {
        margin-left: 70px;
      }
    }
  `]
})
export class LayoutComponent {}
