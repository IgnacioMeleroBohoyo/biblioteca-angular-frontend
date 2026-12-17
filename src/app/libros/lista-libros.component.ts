import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LibroService } from './libro.service';
import { Libro } from './libro.model';

@Component({
  selector: 'app-lista-libros',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section>
      <div class="buscador">
        <input [(ngModel)]="texto" placeholder="Buscar por título o autor"
               (keyup.enter)="buscar()" aria-label="Buscar libros">
        <button type="button" (click)="buscar()">Buscar</button>
        <button type="button" (click)="cargar()">Ver todos</button>
      </div>

      @if (cargando()) {
        <p>Cargando libros...</p>
      } @else if (error()) {
        <p class="error">{{ error() }}</p>
      } @else if (libros().length === 0) {
        <p>No hay libros que mostrar.</p>
      } @else {
        <ul class="lista">
          @for (libro of libros(); track libro.id) {
            <li>
              <div>
                <strong>{{ libro.titulo }}</strong>
                <span>{{ libro.autor }} · {{ libro.anio }} · ISBN {{ libro.isbn }}</span>
              </div>
              <span class="ejemplares">{{ libro.ejemplares }} ejemplares</span>
              <button type="button" (click)="borrar(libro)">Borrar</button>
            </li>
          }
        </ul>
      }
    </section>
  `,
  styles: [`
    .buscador { display: flex; gap: .5rem; margin-bottom: 1rem; }
    .buscador input { flex: 1; padding: .6rem; border: 1px solid #c9ced6; border-radius: 6px; }
    button { padding: .6rem 1rem; border: 0; border-radius: 6px; background: #3457d5; color: #fff; cursor: pointer; }
    .lista { list-style: none; padding: 0; }
    .lista li { display: flex; gap: 1rem; align-items: center; background: #fff;
      padding: 1rem; margin-bottom: .5rem; border-radius: 8px; }
    .lista li div { flex: 1; display: flex; flex-direction: column; }
    .lista span { color: #5a6478; }
    .error { color: #b3261e; }
  `]
})
export class ListaLibrosComponent implements OnInit {
  private readonly servicio = inject(LibroService);
  readonly libros = signal<Libro[]>([]);
  readonly cargando = signal(false);
  readonly error = signal('');
  texto = '';

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');
    this.servicio.listar().subscribe({
      next: pagina => { this.libros.set(pagina.content); this.cargando.set(false); },
      error: () => { this.error.set('No se pudo conectar con la API de biblioteca.'); this.cargando.set(false); }
    });
  }

  buscar(): void {
    if (!this.texto.trim()) { this.cargar(); return; }
    this.cargando.set(true);
    this.servicio.buscar(this.texto.trim()).subscribe({
      next: pagina => { this.libros.set(pagina.content); this.cargando.set(false); },
      error: () => { this.error.set('La búsqueda ha fallado.'); this.cargando.set(false); }
    });
  }

  borrar(libro: Libro): void {
    this.servicio.borrar(libro.id).subscribe({
      next: () => this.libros.update(actuales => actuales.filter(l => l.id !== libro.id)),
      error: () => this.error.set('No se pudo borrar el libro.')
    });
  }
}
