import {T, $, DS} from '@jacob-haskell-curry/core'
import express from 'express'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware'
import {LogMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/LogMiddleware'
import {NonceMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/NonceMiddleware'
import {SignatureMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/SignatureMiddleware'
import * as Handlers from '@jacob-haskell-curry/ethereum/app/Handlers'
import * as config from '@local/config/app/main'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {rpcApex, apex, wsPlus, wsPlusPublicList} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import BN from 'bignumber.js'

let {Any, All, Optional, Placeholder} = Middleware;

//let jsonRpcProviderUrl = 'http://127.0.0.1:7545';
//jsonRpcProviderUrl = 'https://public-en-cypress.klaytn.net';
let {
  jsonRpcProviderUrl, 
  nonceExpiryTime,
  pollGasPricePeriod,
  deployExpiryTime,
  deployGasLimit,
  tokenDecimals,
  addressController,
  addressToken,
  entropy,
  signingKey,
  httpPath,
  port,
  cache: {
    block,
    blockStep,
  },
  apex: {
    ProductId,
    AccountProviderId,
    TicketStep,
    MinTicketNumber,
    FindTicketPeriod,
  },
} = config.config();

let logMiddleware_0 = new LogMiddleware(123);
let logMiddleware_1 = new LogMiddleware(321);
let nonceMiddleware = new NonceMiddleware(nonceExpiryTime);
let signatureMiddleware = new SignatureMiddleware(signingKey, [nonceMiddleware]);

let app = express();
app.use(express.json())
app.use(
  All(
    Any(
      logMiddleware_0,
      //logMiddleware_1,
    ),
    Optional((req, resolve) => {
      resolve(!(
        new RegExp(`^${httpPath('/public/')}`).test(req.path) ||
        new RegExp(`^${httpPath('/test/')}`).test(req.path) ||
        new RegExp(`^${'/coingecko/api/'}`).test(req.path)  ||
        new RegExp(`^${'/greenx-ws/api/'}`).test(req.path)
      ))
    })(All(
      nonceMiddleware,
      signatureMiddleware,
    )),
  )
);
app.get('/coingecko/api/orderbook', Handlers.Coingecko.getOrderbook(rpcApex, wsPlusPublicList[0]));
app.get('/coingecko/api/tickers', Handlers.Coingecko.getTickers(rpcApex, wsPlusPublicList[0]));
app.get('/coingecko/api/trades', Handlers.Coingecko.getTradeHistory(rpcApex, wsPlus));
app.post('/greenx-ws/api/GetBalance', Handlers.Apex.getBalance(rpcApex, wsPlus));
app.post('/greenx-ws/api/GetRemainingPurchaseAmount', Handlers.Apex.getRemainingPurchaseAmount(rpcApex, wsPlus));
app.post('/greenx-ws/api/GetTokenInfo', Handlers.Apex.getTokenInfo(rpcApex, wsPlus));
app.post('/greenx-ws/api/BuyToken', Handlers.Apex.buyTokenSimple(rpcApex, wsPlus));
app.get('/', (req, res) => {
  res.send({
    code0: logMiddleware_0.store.code(req, res),
    code1: logMiddleware_1.store.code(req, res),
    nonce: nonceMiddleware.store.nonce(req, res),
    signingKey: signatureMiddleware.key(),
    signature: signatureMiddleware.sign('jesus-101')
  });
});
app.get(httpPath('/public/nonce'), (req, res) => {
  res.send({
    nonce: nonceMiddleware.getNonce()
  });
});
app.use(
  ((err, req, res, next) => {
    res.send({err: stringifyError(err)});
  }) as express.ErrorRequestHandler
)
app.listen(port, () => {
  console.log(`The HTTP server listens at port ${port}.`);
});

let stringifyError = a => (
  Array.isArray(a) ?
  a.map(stringifyError) :
  a instanceof Error ?
  a.message :
  a
);