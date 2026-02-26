export type EstatusPedido =
  'PENDIENTE' | 'EN_PREPARACION' | 'LISTO' | 'ENTREGADO' | 'CANCELADO';

export interface PedidoItem {
  id: string;
  productoId: string;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  notas?: string;
}

export interface Pedido {
  id: string;
  mesaId: string;
  mesaNumero: number;
  estatus: EstatusPedido;
  total: number;
  notas?: string;
  items: PedidoItem[];
  creadoEn: string;
  actualizadoEn: string;
}

export interface CrearPedidoDto {
  mesaId: string;
  notas?: string;
  items: {
    productoId: string;
    cantidad: number;
    notas?: string;
  }[];
}
