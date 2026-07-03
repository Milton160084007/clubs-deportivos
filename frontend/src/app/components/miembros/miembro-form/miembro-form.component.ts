import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { MiembroService } from '../../../services/miembro.service';
import { ClubService } from '../../../services/club.service';
import { Miembro } from '../../../models/miembro.model';
import { Club } from '../../../models/club.model';

// Componente de formulario para crear y editar miembros
@Component({
  selector: 'app-miembro-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="page animate-fade-in-up">
      <div class="page-header">
        <div>
          <h2 class="page-title">{{ modoEdicion ? 'Editar Miembro' : 'Nuevo Miembro' }}</h2>
          <p class="page-subtitle">{{ modoEdicion ? 'Modifica los datos del miembro' : 'Registra un nuevo miembro' }}</p>
        </div>
        <a routerLink="/miembros" class="btn btn-sm" style="background: rgba(255,255,255,0.08)">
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
                <label for="nombre">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  class="form-control"
                  [class.invalid]="campoInvalido('nombre')"
                  formControlName="nombre"
                  placeholder="Ej: Juan"
                />
                @if (campoInvalido('nombre')) {
                  <span class="error-msg">El nombre es obligatorio</span>
                }
              </div>

              <!-- Campo Apellido -->
              <div class="form-group">
                <label for="apellido">Apellido</label>
                <input
                  type="text"
                  id="apellido"
                  class="form-control"
                  [class.invalid]="campoInvalido('apellido')"
                  formControlName="apellido"
                  placeholder="Ej: Pérez"
                />
                @if (campoInvalido('apellido')) {
                  <span class="error-msg">El apellido es obligatorio</span>
                }
              </div>

              <!-- Campo Email -->
              <div class="form-group">
                <label for="email">Email</label>
                <input
                  type="email"
                  id="email"
                  class="form-control"
                  [class.invalid]="campoInvalido('email')"
                  formControlName="email"
                  placeholder="Ej: juan@correo.com"
                />
                @if (campoInvalido('email')) {
                  <span class="error-msg">
                    {{ form.get('email')?.errors?.['required'] ? 'El email es obligatorio' : 'Formato de email inválido' }}
                  </span>
                }
              </div>

              <!-- Campo Teléfono -->
              <div class="form-group">
                <label for="telefono">Teléfono</label>
                <input
                  type="text"
                  id="telefono"
                  class="form-control"
                  [class.invalid]="campoInvalido('telefono')"
                  formControlName="telefono"
                  placeholder="Ej: 5555-1234"
                />
                @if (campoInvalido('telefono')) {
                  <span class="error-msg">El teléfono es obligatorio</span>
                }
              </div>

              <!-- Campo Club (dropdown) -->
              <div class="form-group full-width">
                <label for="club_id">Club</label>
                <select
                  id="club_id"
                  class="form-control"
                  [class.invalid]="campoInvalido('club_id')"
                  formControlName="club_id"
                >
                  <option value="" disabled>Selecciona un club</option>
                  @for (club of clubes; track club.club_id) {
                    <option [value]="club.club_id">{{ club.nombre }} - {{ club.deporte }}</option>
                  }
                </select>
                @if (campoInvalido('club_id')) {
                  <span class="error-msg">Debe seleccionar un club</span>
                }
              </div>
            </div>

            <!-- Botones de acción -->
            <div class="form-actions">
              <a routerLink="/miembros" class="btn btn-sm" style="background: rgba(255,255,255,0.08)">Cancelar</a>
              <button type="submit" class="btn btn-primary" [disabled]="guardando">
                <span class="material-icons">{{ guardando ? 'hourglass_empty' : 'save' }}</span>
                {{ guardando ? 'Guardando...' : (modoEdicion ? 'Actualizar' : 'Crear Miembro') }}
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

    .full-width {
      grid-column: 1 / -1;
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
export class MiembroFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private miembroService = inject(MiembroService);
  private clubService = inject(ClubService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form!: FormGroup;
  clubes: Club[] = [];
  modoEdicion = false;
  miembroId: number | null = null;
  cargando = false;
  guardando = false;

  ngOnInit(): void {
    // Inicializar el formulario reactivo con validaciones
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      club_id: ['', Validators.required]
    });

    // Cargar la lista de clubes para el dropdown
    this.cargarClubes();

    // Verificar si estamos en modo edición
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicion = true;
      this.miembroId = +id;
      this.cargarMiembro(this.miembroId);
    }
  }

  // Carga los clubes para el selector
  private cargarClubes(): void {
    this.clubService.getAll().subscribe({
      next: (data) => { this.clubes = data; }
    });
  }

  // Carga los datos del miembro para editar
  private cargarMiembro(id: number): void {
    this.cargando = true;
    this.miembroService.getById(id).subscribe({
      next: (miembro) => {
        this.form.patchValue(miembro);
        this.cargando = false;
      },
      error: () => {
        this.router.navigate(['/miembros']);
      }
    });
  }

  // Verifica si un campo es inválido y fue tocado
  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!(control && control.invalid && control.touched);
  }

  // Guarda el miembro (crear o actualizar)
  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando = true;
    const datos: Miembro = this.form.value;

    const operacion = this.modoEdicion
      ? this.miembroService.update(this.miembroId!, datos)
      : this.miembroService.create(datos);

    operacion.subscribe({
      next: () => { this.router.navigate(['/miembros']); },
      error: () => { this.guardando = false; }
    });
  }
}
