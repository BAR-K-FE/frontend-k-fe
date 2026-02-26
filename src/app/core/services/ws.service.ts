import { Injectable } from '@angular/core';
import { Observable, timer } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { retry, share, delay } from 'rxjs/operators';
import { environment } from '@env/environment';
import { WsMessage } from '../models/ws.model';

@Injectable({
  providedIn: 'root'
})
export class WsService {
  private socket$: WebSocketSubject<WsMessage> | null = null;

  conectarMesa(mesaId: string): Observable<WsMessage> {
    const url = `${environment.wsUrl}/ws/mesa/${mesaId}`;
    this.socket$ = webSocket(url);
    return this.socket$.pipe(
      retry({
        count: 10,
        delay: (error, retryCount) =>
          timer(Math.min(1000 * Math.pow(2, retryCount), 30000))
      }),
      share()
    );
  }

  conectarCocina(): Observable<WsMessage> {
    const url = `${environment.wsUrl}/ws/cocina`;
    this.socket$ = webSocket(url);
    return this.socket$.pipe(
      retry({ count: 99, delay: () => timer(3000) }),
      share()
    );
  }

  desconectar(): void {
    this.socket$?.complete();
    this.socket$ = null;
  }
}
