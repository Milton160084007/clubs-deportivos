import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ClubService } from '../../../services/club.service';
import { Club } from '../../../models/club.model';

// Componente de formulario para crear y editar clubes
@Component({
  selector: 'app-club-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="page animate-fade-in-up">
      <div class="page-header">
        <div>
          <h2 class="page-title">{{ modoEdicion ? 'Editar Club' : 'Nuevo Club' }}</h2>
          <p class="page-subtitle">{{ modoEdicion ? 'Modifica los datos del club' : 'Registra un nuevo club deportivo' }}</p>
        </div>
        <a routerLink="/clubes" class="btn btn-sm" style="background: rgba(255,255,255,0.08)">
          <span class="material-icons">arrow_back</span>
          Volver
        </a>
      </div>

      @if (cargando) {
        <div class="loading-spinner"></div>
      } @else {
        <div class="form-card glass">
          <form [formGroup]="form" (ngSubmit)="guardar()">
            <div class="form-grid">
              <!-- Campo Nombre -->
              <div class="form-group">
                <label for="nombre">Nombre del Club</label>
                <input
                  type="text"
                  id="nombre"
                  class="form-control"
                  [class.invalid]="campoInvalido('nombre')"
                  formControlName="nombre"
                  placeholder="Ej: Club Deportivo Nacional"
                />
                @if (campoInvalido('nombre')) {
                  <span class="error-msg">El nombre es obligatorio</span>
                }
              </div>

              <!-- Campo Deporte -->
              <div class="form-group">
                <label for="deporte">Deporte</label>
                <input
                  type="text"
                  id="deporte"
                  class="form-control"
                  [class.invalid]="campoInvalido('deporte')"
                  formControlName="deporte"
                  placeholder="Ej: Fútbol"
                />
                @if (campoInvalido('deporte')) {
                  <span class="error-msg">El deporte es obligatorio</span>
                }
              </div>

              <!-- Campo Ubicación -->
              <div class="form-group">
                <label for="ubicacion">Ubicación</label>
                <input
                  type="text"
                  id="ubicacion"
                  class="form-control"
                  [class.invalid]="campoInvalido('ubicacion')"
                  formControlName="ubicacion"
                  placeholder="Ej: Ciudad de Guatemala"
                />
                @if (campoInvalido('ubicacion')) {
                  <span class="error-msg">La ubicación es obligatoria</span>
                }
              </div>

              <!-- Campo Fecha de Fundación -->
              <div class="form-group">
                <label for="fecha_fundacion">Fecha de Fundación</label>
                <input
                  type="date"
                  id="fecha_fundacion"
                  class="form-control"
                  [class.invalid]="campoInvalido('fecha_fundacion')"
                  formControlName="fecha_fundacion"
                />
                @if (campoInvalido('fecha_fundacion')) {
                  <span class="error-msg">La fecha de fundación es obligatoria</span>
                }
              </div>
            </div>

            <!-- Botones de acción -->
            <div class="form-actions">
              <a routerLink="/clubes" class="btn btn-sm" style="background: rgba(255,255,255,0.08)">Cancelar</a>
              <button type="submit" class="btn btn-primary" [disabled]="guardando">
                <span class="material-icons">{{ guardando ? 'hourglass_empty' : 'save' }}</span>
                {{ guardando ? 'Guardando...' : (modoEdicion ? 'Actualizar' : 'Crear Club') }}
              </button>
            </div>
          </form>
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

    .form-card {
      max-width: 700px;
      padding: 32px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 0 24px;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 12px;
      padding-top: 24px;
      border-top: 1px solid var(--border-color);
    }

    button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none !important;
    }
  `]
})
export class ClubFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private clubService = inject(ClubService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form!: FormGroup;
  modoEdicion = false;
  clubId: number | null = null;
  cargando = false;
  guardando = false;

  ngOnInit(): void {
    // Inicializar el formulario reactivo
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      deporte: ['', Validators.required],
      ubicacion: ['', Validators.required],
      fecha_fundacion: ['', Validators.required]
    });

    // Verificar si estamos en modo edición
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicion = true;
      this.clubId = +id;
      this.cargarClub(this.clubId);
    }
  }

  // Carga los datos del club para editar
  private cargarClub(id: number): void {
    this.cargando = true;
    this.clubService.getById(id).subscribe({
      next: (club) => {
        this.form.patchValue(club);
        this.cargando = false;
      },
      error: () => {
        this.router.navigate(['/clubes']);
      }
    });
  }

  // Verifica si un campo es inválido y fue tocado
  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!(control && control.invalid && control.touched);
  }

  // Guarda el club (crear o actualizar)
  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando = true;
    const datos: Club = this.form.value;

    const operacion = this.modoEdicion
      ? this.clubService.update(this.clubId!, datos)
      : this.clubService.create(datos);

    operacion.subscribe({
      next: () => { this.router.navigate(['/clubes']); },
      error: () => { this.guardando = false; }
    });
  }
}
