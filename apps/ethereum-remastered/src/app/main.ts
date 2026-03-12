import {T, $, DS} from '@jacob-haskell-curry/core'
import express from 'express'
import * as ethers from 'ethers'
//import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware'
import {LogMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/LogMiddleware'
import {NonceMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/NonceMiddleware'
import {SignatureMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/SignatureMiddleware'
import {DeployDepositAddressSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/DeployDepositAddressSchedule'
import {QueryGasPriceSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/QueryGasPriceSchedule'
import {ProcessLogsSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/ProcessLogsSchedule'
import {ProcessWithdrawalsSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/ProcessWithdrawalsSchedule'
import {Controller} from '@solidity/deposit-key/Controller'
import {ControllerAbi} from '@solidity/deposit-key/abi/Controller'
import {IERC20} from '@solidity/deposit-key/IERC20'
import {IERC20Abi} from '@solidity/deposit-key/abi/IERC20'
import * as Handlers from '@jacob-haskell-curry/ethereum/app/Handlers'
import * as config from '@local/config/app/main'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {rpcApex, apex, wsPlus, wsPlusPublicList} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import BN from 'bignumber.js'
import {privateKeyOperator, privateKeyWallet} from '@jacob-haskell-curry/ethereum/app/Store/nacl'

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

let jsonRpcProvider = (function () {
  let err = new Error('The JsonRpcProvider is being initialized.');
  let jsonRpcProvider: ethers.providers.JsonRpcProvider | null = null;
  ;(function loop() {
    try {
      let provider = new ethers.providers.JsonRpcProvider(jsonRpcProviderUrl);
      provider._ready()
        .then(
          () => {jsonRpcProvider = provider},
          _ => {
            err = _;
            new DS.Promise.ES6(r => setTimeout(r, 5e3)).then(loop);
          }
        );
    } catch (_) {
      err = _;
    }
  })();
  return () => {
    if (jsonRpcProvider === null) 
      throw err;
    return jsonRpcProvider;
  };
})();
let signer = (privateKey = privateKeyOperator) => (
  new ethers.Wallet(privateKey, jsonRpcProvider())
);
let contractController = (privateKey = privateKeyOperator) => (
  new ethers.Contract(addressController, ControllerAbi(), signer(privateKey)) as Controller
);
let contractToken = (privateKey = privateKeyOperator) => (
  new ethers.Contract(addressToken, IERC20Abi(), signer(privateKey)) as IERC20
);

let logMiddleware_0 = new LogMiddleware(123);
let logMiddleware_1 = new LogMiddleware(321);
let nonceMiddleware = new NonceMiddleware(nonceExpiryTime);
let signatureMiddleware = new SignatureMiddleware(signingKey, [nonceMiddleware]);

let queryGasPriceSchedule = new QueryGasPriceSchedule(jsonRpcProvider, pollGasPricePeriod);
let deployDepositAddressSchedule = new DeployDepositAddressSchedule(
  [queryGasPriceSchedule], 
  signer, deployExpiryTime, ethers.BigNumber.from(deployGasLimit), addressController, Hex.decode(new Hex(entropy))
);
let processWithdrawalsSchedule = new ProcessWithdrawalsSchedule(
  () => signer(privateKeyWallet),
  () => contractToken(privateKeyWallet), tokenDecimals,
  rpcApex, 
  wsPlus, 
  ProductId, 
  TicketStep, 
  MinTicketNumber, 
  FindTicketPeriod
);
let eventSignature = 'Transfer(address,address,uint256)';
eventSignature = 'Deposit(address,uint256,uint256)';
let eventTopic = ethers.utils.id(eventSignature);
let abi = JSON.stringify([
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "name": "depositKey",
        "type": "address"
      },
      {
        "indexed": false,
        "name": "index",
        "type": "uint256"
      },
      {
        "indexed": false,
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "Deposit",
    "type": "event"
  }
]);
let abiInterface = new ethers.utils.Interface(abi);
let processLogsSchedule = new ProcessLogsSchedule(jsonRpcProvider, block => {config.updateConfig({cache: {block}})}, {
  address: addressController,
  topics: [eventTopic],
  fromBlock: block,
  blockStep: blockStep,
  onLoop: (block, next) => {
    console.log(`onLoop ${block}`);
    next();
  },
  onBlockBoundary: (block, next) => {
    console.log(`onBlockBoundary ${block}`);
    new DS.Promise.ES6(r => setTimeout(r, 5e3)).then(next);
  },
  onFindLogs: (err, logs, block, next, resolve, reject) => {
    let promise = DS.Promise.resolve<void, T.Any>();
    console.log({block, logs, nLogs: logs.length});
    logs.forEach(log => {
      let parsedLog = abiInterface.parseLog(log);
      console.log(parsedLog);
      let [depositKey, index, amount] = parsedLog.args;
      if (
        typeof depositKey === 'string' &&
        ethers.BigNumber.isBigNumber(index) &&
        ethers.BigNumber.isBigNumber(amount)
      ) {
        let normAmount = new BN(amount.toString()).div(new BN(10).pow(18));
        let AccountId = index.toNumber();
        promise = promise.then(() => promisify(
          rpcApex.send(0, 'GetAccountInfo', {
            OMSId: 1,
            AccountId,
          })(wsPlus.ws)
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(account => (
              apex.CreateDepositTicket(rpcApex, wsPlus)({
                "AccountProviderId": AccountProviderId,
                AccountId,
                "AssetId": ProductId,
                "Amount": normAmount.toNumber(),
                "OMSId": 1,
                OperatorId: 1,
                DepositInfo: JSON.stringify({
                  TemplateType: 'Standard',
                  Fullname: account.AccountName,
                  Comments: 'created for Klaytn Testnet Baobab',
                  Tx: log.transactionHash,
                  Url: `https://baobab.klaytnscope.com/tx/${log.transactionHash}`,
                  DepositAddress: `https://baobab.klaytnscope.com/address/${depositKey}`,
                  DepositAmount: normAmount.toString(),
                }),
                "Status": "New"
              })
                .then(console.log, console.error)
            ))
        ))
      }
    });
    promise = promise.then(() => new DS.Promise.ES6(r => setTimeout(r, 5e3)));
    promise.then(next);
  }
})
queryGasPriceSchedule.start();
deployDepositAddressSchedule.start();
processLogsSchedule.start();
processWithdrawalsSchedule.start();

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
        new RegExp(`^${'/coingecko/api/'}`).test(req.path)
      ))
    })(All(
      nonceMiddleware,
      signatureMiddleware,
    )),
  )
);
app.get(httpPath('/private/account'), Handlers.Controller.getAccount(deployDepositAddressSchedule, jsonRpcProvider));
app.post(httpPath('/private/account'), Handlers.Controller.addAccount(deployDepositAddressSchedule));
app.get(httpPath('/public/deposit-address'), Handlers.Controller.getDepositAddress(contractController));
app.get('/coingecko/api/orderbook', Handlers.Coingecko.getOrderbook(rpcApex, wsPlusPublicList[0]));
app.get('/coingecko/api/tickers', Handlers.Coingecko.getTickers(rpcApex, wsPlusPublicList[0]));
app.get('/coingecko/api/trades', Handlers.Coingecko.getTradeHistory(rpcApex, wsPlus));
app.post('/greenx-ws/api/GetBalance', Handlers.Apex.getBalance(rpcApex, wsPlus));
app.post('/greenx-ws/api/GetRemainingPurchaseAmount', Handlers.Apex.getRemainingPurchaseAmount(rpcApex, wsPlus));
app.post('/greenx-ws/api/GetTokenInfo', Handlers.Apex.getTokenInfo(rpcApex, wsPlus));
app.post('/greenx-ws/api/BuyToken', Handlers.Apex.buyToken(rpcApex, wsPlus));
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