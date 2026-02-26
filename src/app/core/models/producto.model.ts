export interface Categoria {
  id: string;
  nombre: string;
  orden: number;
  productos: Producto[];
}

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imagenUrl: string;
  disponible: boolean;
  categoriaId: string;
}

export interface ItemCarrito extends Producto {
  cantidad: number;
  notas?: string;
}
