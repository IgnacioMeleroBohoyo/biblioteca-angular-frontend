import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro, LibroRequest, PaginaLibros } from './libro.model';

@Injectable({ providedIn: 'root' })
export class LibroService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/libros';

  listar(pagina = 0, tamano = 10): Observable<PaginaLibros> {
    const params = new HttpParams().set('page', pagina).set('size', tamano);
    return this.http.get<PaginaLibros>(this.apiUrl, { params });
  }

  buscar(texto: string): Observable<PaginaLibros> {
    const params = new HttpParams().set('texto', texto);
    return this.http.get<PaginaLibros>(`${this.apiUrl}/buscar`, { params });
  }

  crear(libro: LibroRequest): Observable<Libro> {
    return this.http.post<Libro>(this.apiUrl, libro);
  }

  borrar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
