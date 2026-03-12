import {T} from '@jacob-haskell-curry/core'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware'
import {randomBytes} from 'crypto'

let _ = {
  code: `code_${randomBytes(32)}`,
};

declare namespace LogMiddleware {
  interface Store extends Middleware.Store {
    code: Middleware.Handle<T.Number>;
  }
}
class LogMiddleware extends Middleware<LogMiddleware.Store> {
  constructor(code: T.Number) {
    super({
      identifier: ['Log'],
      store: {
        code: (req, res) => res.locals[_.code],
      },
      handler: (req, res, next) => {
        console.log(req.path);
        res.locals[_.code] = code;
        new Promise(r => setTimeout(r, 0e3)).then(next);
      },
    });
  }
}

export {LogMiddleware}
export default LogMiddleware