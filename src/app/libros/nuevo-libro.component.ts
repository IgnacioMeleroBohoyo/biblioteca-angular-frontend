import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LibroService } from './libro.service';

@Component({
  selector: 'app-nuevo-libro',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Añadir libro</h2>
    <form [formGroup]="formulario" (ngSubmit)="guardar()">
      <label>Título <input formControlName="titulo"></label>
      <label>Autor <input formControlName="autor"></label>
      <label>ISBN <input formControlName="isbn"></label>
      <label>Año <input type="number" formControlName="anio"></label>
      <label>Ejemplares <input type="number" formControlName="ejemplares"></label>
      @if (error()) { <p class="error">{{ error() }}</p> }
      <button type="submit" [disabled]="formulario.invalid || guardando()">
        {{ guardando() ? 'Guardando...' : 'Guardar libro' }}
      </button>
    </form>
  `,
  styles: [`
    form { display: flex; flex-direction: column; gap: 1rem; background: #fff;
      padding: 1.5rem; border-radius: 8px; }
    label { display: flex; flex-direction: column; gap: .3rem; font-weight: 600; }
    input { padding: .6rem; border: 1px solid #c9ced6; border-radius: 6px; font-weight: 400; }
    button { padding: .7rem; border: 0; border-radius: 6px; background: #3457d5; color: #fff; cursor: pointer; }
    button:disabled { background: #9aa7c7; cursor: not-allowed; }
    .error { color: #b3261e; }
  `]
})
export class NuevoLibroComponent {
  private readonly fb = inject(FormBuilder);
  private readonly servicio = inject(LibroService);
  private readonly router = inject(Router);
  readonly guardando = signal(false);
  readonly error = signal('');

  readonly formulario = this.fb.nonNullable.group({
    titulo: ['', Validators.required],
    autor: ['', Validators.required],
    isbn: ['', Validators.required],
    anio: [new Date().getFullYear(), [Validators.required, Validators.min(1000)]],
    ejemplares: [1, [Validators.required, Validators.min(0)]]
  });

  guardar(): void {
    if (this.formulario.invalid) { return; }
    this.guardando.set(true);
    this.error.set('');
    this.servicio.crear(this.formulario.getRawValue()).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => { this.error.set('No se pudo guardar. Revisa los datos y que la API esté en marcha.'); this.guardando.set(false); }
    });
  }
}
