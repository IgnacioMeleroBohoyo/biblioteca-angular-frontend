export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  isbn: string;
  anio: number;
  ejemplares: number;
}

export interface LibroRequest {
  titulo: string;
  autor: string;
  isbn: string;
  anio: number;
  ejemplares: number;
}

export interface PaginaLibros {
  content: Libro[];
  totalElements: number;
  totalPages: number;
  number: number;
}
