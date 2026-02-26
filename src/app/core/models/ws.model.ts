import { Pedido } from './pedido.model';

export interface WsMessage {
  tipo: 'PEDIDO_NUEVO' | 'ESTATUS_ACTUALIZADO' | 'PEDIDO_LISTO';
  payload: Partial<Pedido>;
}
