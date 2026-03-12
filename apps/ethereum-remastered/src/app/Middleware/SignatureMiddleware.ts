import {T, TG, $} from '@jacob-haskell-curry/core'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware'
import {randomBytes} from 'crypto'
import {sha256, Hasher} from 'emn178/sha256'
import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {NonceMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/NonceMiddleware'

let _ = {
  signature: `signature_${randomBytes(32)}`,
};

let HeadersTG = TG.Object({
  signature: TG.String(),
});
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace SignatureMiddleware {
      let Headers: typeof HeadersTG;
    }
  }
}
TG.SignatureMiddleware = {
  Headers: HeadersTG,
};

declare namespace SignatureMiddleware {
  interface Store extends Middleware.Store {
    signature: Middleware.Handle<T.String>;
  }
}
class SignatureMiddleware extends Middleware<SignatureMiddleware.Store> {
  private signingKey: T.String;
  private hasher: Hasher;
  dependencies: [NonceMiddleware];
  constructor(signingKey: T.String, dependencies: [NonceMiddleware]) {
    super({
      identifier: ['Signature'],
      store: {
        signature: (req, res) => {
          let signature = res.locals[_.signature];
          if (typeof signature === 'undefined')
            throw new Error(`The middleware "SignatureMiddleware" isn't passed.`);
          return signature;
        },
      },
      handler: function (this: SignatureMiddleware, req, res, next) {
        let [nonceMiddleware] = this.dependencies;
        let {headers} = req;
        if (TG.SignatureMiddleware.Headers.guard(headers)) {
          let {signature} = headers;
          res.locals[_.signature] = signature;
          let nonce = nonceMiddleware.store.nonce(req, res);
          if (!(Hex.decode(new Hex(signature)).eq(Hex.decode(new Hex(this.sign(`nonce=${nonce}`)))))) {
            next(new Error(`The signature "signature"="${signature}" is incorrect.`));
          } else {
            next();
          }
          return;
        }
        next(new Error('The signature "signature" is required.'));
      },
    });
    this.signingKey = signingKey;
    this.hasher = sha256.hmac.create(this.signingKey);
    this.dependencies = dependencies;
  }
  init(self: SignatureMiddleware) {
    this.signingKey = self.signingKey;
    this.hasher = self.hasher;
    this.dependencies = self.dependencies;
    this.key = self.key;
    this.sign = self.sign;
  }
  key() {
    return this.signingKey;
  }
  sign(message: T.String): [signature: T.String][0] {
    return SignatureMiddleware.sign(this.signingKey, message);
  }
  static sign(signingKey: T.String, message: T.String): [signature: T.String][0] {
    return sha256.hmac(signingKey, message);
  }
}

export {SignatureMiddleware}
export default SignatureMiddleware