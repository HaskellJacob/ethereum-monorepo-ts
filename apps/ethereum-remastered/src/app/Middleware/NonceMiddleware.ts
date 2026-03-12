import {T, TG, $} from '@jacob-haskell-curry/core'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware'
import {randomBytes} from 'crypto'

let _ = {
  nonce: `nonce_${randomBytes(32)}`,
};

let HeadersTG = TG.Object({
  nonce: TG.Int.String(),
});
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace NonceMiddleware {
      let Headers: typeof HeadersTG;
    }
  }
}
TG.NonceMiddleware = {
  Headers: HeadersTG,
};

declare namespace NonceMiddleware {
  interface Store extends Middleware.Store {
    nonce: Middleware.Handle<T.Int>;
  }
}
class NonceMiddleware extends Middleware<NonceMiddleware.Store> {
  constructor(timeExpiry: T.Int) {
    super({
      identifier: ['Nonce'],
      store: {
        nonce: (req, res) => {
          let nonce = res.locals[_.nonce];
          if (typeof nonce === 'undefined')
            throw new Error(`The middleware "NonceMiddleware" isn't passed.`);
          return nonce;
        },
      },
      handler: (req, res, next) => {
        let {headers} = req;
        if (TG.NonceMiddleware.Headers.guard(headers)) {
          let nonce = parseInt(headers.nonce);
          let timestamp = NonceMiddleware.getNonce();
          if (isNaN(nonce)) {
            next(new Error('The nonce "nonce" is required.'));
          } else if (nonce + timeExpiry < timestamp) {
            next(new Error(`The nonce "nonce" expires.`));
          } else {
            res.locals[_.nonce] = nonce;
            next();
          }
          return;
        }
        next(new Error('The nonce "nonce" is required.'));
      },
    });
  }
  init(self: NonceMiddleware) {
    this.getNonce = self.getNonce;
  }
  getNonce() {
    return NonceMiddleware.getNonce();
  }
  static getNonce(): T.Int {
    return Date.now();
  }
}

export {NonceMiddleware}
export default NonceMiddleware