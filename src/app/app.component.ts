import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="cabecera">
      <h1>Biblioteca</h1>
      <nav>
        <a routerLink="/">Libros</a>
        <a routerLink="/nuevo">Añadir libro</a>
      </nav>
    </header>
    <main class="contenido">
      <router-outlet />
    </main>
  `,
  styles: [`
    .cabecera { display: flex; justify-content: space-between; align-items: center;
      padding: 1rem 2rem; background: #1c2333; color: #fff; }
    .cabecera h1 { margin: 0; font-size: 1.4rem; }
    .cabecera nav a { color: #cdd6f4; margin-left: 1rem; text-decoration: none; }
    .contenido { max-width: 900px; margin: 2rem auto; padding: 0 1rem; }
  `]
})
export class AppComponent {}
