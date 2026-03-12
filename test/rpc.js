let WebSocket = require('ws');

class WebSocketPlus {
  constructor(wsThunk) {
    this.wsThunk = wsThunk;
    ;(function connect(i = 0) {
      console.log(`connect ${i}`);
      this.ws = this.wsThunk();
      this.listenError();
      this.ws.addEventListener('close', () => {
        console.log('onClose');
        this.ws.removeAllListeners();
        new Promise(r => setTimeout(r, 1e3)).then(() => connect.bind(this)(i + 1));
      });
      new Promise(r => setTimeout(r, 10e3)).then(() => this.ws.emit('error', ['intentional']));
    }).call(this);
  }
  onDisconnect() {
    this.ws.close();
  }
  listenError() {
    this.ws.addEventListener('error', (...args) => {
      console.log('onError');
      console.log(args);
      new Promise(r => setTimeout(r, 1e3)).then(() => this.onDisconnect());
    });
  }
}

let rpcApex = (
	((i = 0) => (
		(m, n, o, timeoutTime = 10e3) => ws => (
			((j = i) => new Promise((resolve, reject) => {
				ws.send(JSON.stringify({
					m,
					i: i++,
					n,
					o: JSON.stringify(o),
				}));
        resolve = (resolve => (
          (...args) => {
            resolve(...args);
            ws.removeEventListener('message', g);
          }
        ))(resolve);
        reject = (reject => (
          (...args) => {
            reject(...args);
            ws.removeEventListener('message', g);
          }
        ))(reject);
				let g = ev => {
					try {
						let payload = JSON.parse(ev.data);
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
			}))()
		)
	))()
);

let url = 'wss://api.cryptosx.io:10443/WSGateway/';
let wsPlus = new WebSocketPlus(() => new WebSocket(url));

;(function loop(i = 0) {
  console.log(`loop ${i}`);
  rpcApex(0, 'AuthenticateUser', {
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