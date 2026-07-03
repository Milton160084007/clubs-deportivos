import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ClubListComponent } from './components/clubs/club-list/club-list.component';
import { ClubFormComponent } from './components/clubs/club-form/club-form.component';
import { MiembroListComponent } from './components/miembros/miembro-list/miembro-list.component';
import { MiembroFormComponent } from './components/miembros/miembro-form/miembro-form.component';

// Rutas de la aplicación, todas envueltas dentro del layout
export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'clubes', component: ClubListComponent },
      { path: 'clubes/nuevo', component: ClubFormComponent },
      { path: 'clubes/editar/:id', component: ClubFormComponent },
      { path: 'miembros', component: MiembroListComponent },
      { path: 'miembros/nuevo', component: MiembroFormComponent },
      { path: 'miembros/editar/:id', component: MiembroFormComponent }
    ]
  }
];
