import { Routes } from '@angular/router';
import { ListaLibrosComponent } from './libros/lista-libros.component';
import { NuevoLibroComponent } from './libros/nuevo-libro.component';

export const routes: Routes = [
  { path: '', component: ListaLibrosComponent },
  { path: 'nuevo', component: NuevoLibroComponent },
  { path: '**', redirectTo: '' }
];
