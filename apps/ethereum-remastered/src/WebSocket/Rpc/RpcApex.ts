import WebSocket from 'ws'
import {T, TG, $} from '@jacob-haskell-curry/core'
import {WebSocketPlus} from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'

let PayloadTG = TG.Object({
  m: TG.Int(),
  i: TG.Int(),
  n: TG.String(),
  o: TG.Any(),
});

let RequestTG = {
  AuthenticateUser: TG.Object({
    APIKey: TG.String(),
    "Signature": TG.String(),
    "UserId": TG.Int.String(),
    "Nonce": TG.Int.String(),
  }),
};

let ResponseTG = {
  AuthenticateUser: TG.Object({
    Authenticated: TG.Bool(),
    SessionToken: TG.String(),
  })
};

class RpcApex<
  TRequests extends T.Object.Record<T.String, TG.TypeGuard>, 
  TResponses extends T.Object.Record<T.String, TG.TypeGuard>
> {
  private i: T.Int;
  private reqTG: TRequests;
  private resTG: TResponses;
  constructor(reqTG: TRequests, resTG: TResponses) {
    this.i = 0;
    this.reqTG = reqTG;
    this.resTG = resTG;
  }
  send<N extends keyof TRequests>(m: T.Int, n: N, o: TG.TypeGuard.TValue<TRequests[N]>, timeoutTime = 10e3) {
    let rpc = this;
    return (ws: WebSocket): Promise<N extends keyof TResponses ? TG.TypeGuard.TValue<TResponses[N]> : never> => (
			$.placeholder(((j = rpc.i) => (
        new Promise((resolve, reject) => {
          ws.send(JSON.stringify({
            m,
            i: rpc.i++,
            n,
            o: JSON.stringify(o),
          }));
          resolve = (resolve => (
            value => {
              resolve(value);
              ws.removeEventListener('message', g);
            }
          ))(resolve);
          reject = (reject => (
            reason => {
              reject(reason);
              ws.removeEventListener('message', g);
            }
          ))(reject);
          let g = (ev: WebSocket.MessageEvent) => {
            try {
              let payload = JSON.parse(ev.data.toString());
              if (!(PayloadTG.guard(payload))) {
                throw new Error('RpcApex payload is invalid.');
              }
              if (payload.i == j && payload.n === n) {
                let resp = {} as T.Any;
                try {
                  resp = JSON.parse(payload.o);
                  ;(function injectCustomTag() {
                    if (typeof resp.errormsg === 'string')
                      resp.isError = true;
                    else
                      resp.isError = false;
                  })();
                  rpc.resTG[n as keyof TResponses].asyncGuard(resp)(
                    target => {},
                    stackTrace => {throw stackTrace.guard.path()}
                  );
                } catch (err) {
                  console.log(err);
                  throw payload.o;
                }
                resolve(resp);
              }
            } catch (err) {
              reject(err);
            }
          };
          ws.addEventListener('message', g);
          new Promise(r => setTimeout(r, timeoutTime))
            .then(() => reject(new Error('timeout')));
        }
      )))())
		);
  }
}
/*
RpcApex.prototype.send = $.applyL(RpcApex.prototype.send)(send => function (this, ...args) {
  return ws => (
    (new $.Function(send).call(this, ...args)(ws) as Promise<T.Any>)
      .then(resp => {
        if (typeof resp.errormsg === 'string')
          resp.isError = true;
        else if (typeof resp.errormsg === 'undefined')
          resp.isError = false;
        return resp;
      })
  );
});
*/

export {RpcApex}
export default RpcApex

let rpcApexSend = (
	((i = 0) => (
		(m: T.Int, n: T.String, o: T.Any, timeoutTime = 10e3) => 
    (ws: WebSocket) => (
			((j = i) => (
        new Promise((resolve, reject) => {
          ws.send(JSON.stringify({
            m,
            i: i++,
            n,
            o: JSON.stringify(o),
          }));
          resolve = (resolve => (
            value => {
              resolve(value);
              ws.removeEventListener('message', g);
            }
          ))(resolve);
          reject = (reject => (
            reason => {
              reject(reason);
              ws.removeEventListener('message', g);
            }
          ))(reject);
          let g = (ev: WebSocket.MessageEvent) => {
            try {
              let payload = JSON.parse(ev.data.toString());
              if (payload.i == j && payload.n === n) {
                let resp = {};
                try {
                  resp = JSON.parse(payload.o)
                } catch (err) {
                  throw new Error(payload.o);
                }
                resolve(resp);
              }
            } catch (err) {
              reject(err);
            }
          };
          ws.addEventListener('message', g);
          new Promise(r => setTimeout(r, timeoutTime))
            .then(() => reject(new Error('timeout')));
        }
      )))()
		)
	))()
);

function test() {
  let url = 'wss://api.cryptosx.io:10443/WSGateway/';
  let wsPlus = new WebSocketPlus(() => new WebSocket(url));
  
  let rpcApex = new RpcApex(RequestTG, ResponseTG);
  ;(function loop(i = 0) {
    console.log(`loop ${i}`);
    rpcApex.send(0, 'AuthenticateUser', {
      "APIKey": "6e11dd303a6385e7368abbf4aaf86bee",
      "Signature": "a74414ebbf2a8f208d8b27cb9a6218a18fe469e04284234e278844c7a028a6b2",
      "UserId": "17",
      "Nonce": "3978043308"
    })(wsPlus.ws)
      .then(console.log)
      .catch(console.error)
      .then(() => new Promise(r => setTimeout(r, 3e3)))
      .then(() => loop(i + 1));
  })();
}