import WebSocket from 'ws'
import {T, TG, $} from '@jacob-haskell-curry/core'

class WebSocketPlus {
  ws: WebSocket;
  reconnectTime: T.Int = 10e3;
  private wsThunk: () => [new: WebSocket][0];
  constructor(wsThunk: () => [new: WebSocket][0]) {
    this.wsThunk = wsThunk;
    new $.Function(function connect(this: WebSocketPlus, i: T.Int = 0): void {
      console.log(`connect ${i}`);
      this.ws = this.wsThunk();
      this.listenError();
      this.ws.addEventListener('close', () => {
        console.log('onClose');
        this.ws.removeAllListeners();
        new Promise(r => setTimeout(r, this.reconnectTime)).then(() => new $.Function(connect).bind(this)(i + 1));
      });
      //new Promise(r => setTimeout(r, 10e3)).then(() => this.ws.emit('error', ['intentional']));
    }).call(this);
  }
  reconnect() {
    this.ws = this.wsThunk();
  }
  onDisconnect() {
    this.ws.close();
  }
  listenError() {
    this.ws.addEventListener('error', errEvent => {
      console.log('onError');
      console.log(errEvent.message);
      new Promise(r => setTimeout(r, 1e3)).then(() => this.onDisconnect());
    });
  }
}

export {WebSocketPlus}
export default WebSocketPlus