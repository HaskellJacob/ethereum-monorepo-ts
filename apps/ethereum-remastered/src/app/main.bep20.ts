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
import {ProcessWithdrawalsSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/BEP20ProcessWithdrawalsSchedule'
import {Controller} from '@solidity/deposit-key/Controller'
import {ControllerAbi} from '@solidity/deposit-key/abi/Controller'
import {IERC20} from '@solidity/deposit-key/IERC20'
import {IERC20Abi} from '@solidity/deposit-key/abi/IERC20'
import * as Handlers from '@jacob-haskell-curry/ethereum/app/Handlers'
import * as config from '@local/config/app/main'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {rpcApex, apex, wsPlus, wsPlusPublicList} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {promisify, randInt} from '@jacob-haskell-curry/ethereum/util/common'
import {defaultRetryTransaction as retryTransaction, sendTransaction} from '@jacob-haskell-curry/ethereum/ethers/common'
import BN from 'bignumber.js'
import {privateKeyOperator, privateKeyWallet, addressOperator, addressWallet} from '@jacob-haskell-curry/ethereum/app/Store/nacl'
import * as fs from 'fs'

let {Any, All, Optional, Placeholder} = Middleware;

let minApexTokenDecimals = 4;
let minApexAmount = Number((() => {
  let str = '0';
  let decimals = minApexTokenDecimals - 1;
  if (decimals != 0) {
    str += '.';
    while ((decimals--) != 0) {
      str += '0';
    }
    str += '1';
  } else {
    str = '1';
  }
  return str;
})());
//let jsonRpcProviderUrl = 'http://127.0.0.1:7545';
//jsonRpcProviderUrl = 'https://public-en-cypress.klaytn.net';
let {
  jsonRpcProviderUrl,
  jsonRpcProviderUrls,
  nonceExpiryTime,
  pollGasPricePeriod,
  deployExpiryTime,
  deployGasLimit,
  tokenDecimals,
  addressController,
  addressToken,
  entropy: _entropy,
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
  secretKey,
} = config.config();
let entropy = Hex.decode(new Hex(_entropy));
let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
let indicesByDepositAddress: Record<[depositAddress: T.String][0], [index: T.Int][0]> = {};
let blobpathDepositAddresses = 'bep20-deposit-addresses.json';

/*
for (let i = 0; i < 1e3; i++) {
  let depositAddress = DeployDepositAddressSchedule.getAccount(seedNode, i).address.toLowerCase();
  indicesByDepositAddress[depositAddress] = i;
}
*/
indicesByDepositAddress = JSON.parse(fs.readFileSync(blobpathDepositAddresses, 'utf8'));
console.log(indicesByDepositAddress);

let minBalanceForSweep = ethers.BigNumber.from(20).mul(ethers.BigNumber.from(10).pow(tokenDecimals));

function singleJsonRpcProvider() {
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
}
function multiJsonRpcProvider() {
  let err = new Error('The JsonRpcProvider is being initialized.');
  let jsonRpcProviders: ethers.providers.JsonRpcProvider[] = [];
  jsonRpcProviderUrls.forEach((jsonRpcProviderUrl) => {
    ;(function loop() {
      try {
        let provider = new ethers.providers.JsonRpcProvider(jsonRpcProviderUrl);
        provider._ready()
          .then(
            () => {jsonRpcProviders.push(provider)},
            _ => {
              err = _;
              new DS.Promise.ES6(r => setTimeout(r, 5e3)).then(loop);
            }
          );
      } catch (_) {
        err = _;
      }
    })();
  });
  return () => {
    if (jsonRpcProviders.length == 0) 
      throw err;
    let i = randInt(0, jsonRpcProviders.length - 1);
    let jsonRpcProvider = jsonRpcProviders[i];
    return jsonRpcProvider;
  };
}
function retryJsonRpcProvider() {
  let err = new Error('The JsonRpcProvider is being initialized.');
  let jsonRpcProvider: ethers.providers.JsonRpcProvider | null = null;
  let maxRetryCount = 3;
  ;(function loop(i = 0, retryCount = 0) {
    i = i % jsonRpcProviderUrls.length;
    let jsonRpcProviderUrl = jsonRpcProviderUrls[i];
    console.log({jsonRpcProviderUrl});
    try {
      let provider = new ethers.providers.JsonRpcProvider(jsonRpcProviderUrl);
      provider.getLogs = $.applyL(provider.getLogs)(getLogs => function (this: ethers.providers.JsonRpcBatchProvider, ...args) {
        return 0 ||
        new $.Function(getLogs).apply(this, args)
          .catch(err => {
            console.log(err);
            console.log({retryCount});
            if ((retryCount++) == maxRetryCount) {
              loop(i + 1);
            }
            throw err;
          })
      });
      provider._ready()
        .then(
          () => {jsonRpcProvider = provider},
          _ => {
            err = _;
            new DS.Promise.ES6(r => setTimeout(r, 5e3)).then(() => loop(i + 1));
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
}
let jsonRpcProvider = retryJsonRpcProvider();
let signer = (privateKey = privateKeyOperator) => (
  new ethers.Wallet(privateKey, jsonRpcProvider())
);
let contractController = (privateKey = privateKeyOperator) => (
  new ethers.Contract(addressController, ControllerAbi(), signer(privateKey)) as Controller
);
let contractToken = (privateKey = privateKeyOperator) => (
  new ethers.Contract(addressToken, IERC20Abi(), signer(privateKey)) as IERC20
);
let getAccount = (AccountId: T.Int) => {
  let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
  let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
  let accountNode = DeployDepositAddressSchedule.getAccount(seedNode, AccountId);
  return accountNode;
}

let logMiddleware_0 = new LogMiddleware(123);
let logMiddleware_1 = new LogMiddleware(321);
let nonceMiddleware = new NonceMiddleware(nonceExpiryTime);
let signatureMiddleware = new SignatureMiddleware(signingKey, [nonceMiddleware]);

let queryGasPriceSchedule = new QueryGasPriceSchedule(jsonRpcProvider, pollGasPricePeriod);
let deployDepositAddressSchedule = new DeployDepositAddressSchedule(
  [queryGasPriceSchedule], 
  signer, deployExpiryTime, ethers.BigNumber.from(deployGasLimit), addressController, entropy
);
let processWithdrawalsSchedule = new ProcessWithdrawalsSchedule(
  (privateKey = privateKeyWallet) => signer(privateKey),
  (privateKey = privateKeyWallet) => contractToken(privateKey), tokenDecimals,
  rpcApex, 
  wsPlus, 
  ProductId,
  AccountProviderId, 
  TicketStep, 
  MinTicketNumber, 
  FindTicketPeriod,
  privateKeyOperator,
  privateKeyWallet,
  getAccount,
);
let eventSignature = 'Transfer(address,address,uint256)';
let eventTopic = ethers.utils.id(eventSignature);
let abi = JSON.stringify([
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "name": "from",
        "type": "address"
      },
      {
        "indexed": true,
        "name": "to",
        "type": "address"
      },
      {
        "indexed": false,
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "Transfer",
    "type": "event"
  }
]);
let abiInterface = new ethers.utils.Interface(abi);

let processLogsSchedule = new ProcessLogsSchedule(jsonRpcProvider, block => {config.updateConfig({cache: {block}})}, {
  address: addressToken,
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
    console.log({block, logs: logs.length});
    
    logs.forEach(log => {
      try {
        let parsedLog = abiInterface.parseLog(log);
        //console.log(parsedLog);
        let [from, to, amount] = parsedLog.args;
        let AccountId: T.Int;
        if (
          typeof from === 'string' &&
          typeof to === 'string' &&
          ethers.BigNumber.isBigNumber(amount) &&
          typeof (AccountId = indicesByDepositAddress[to = to.toLowerCase()]) === 'number'
        ) {
          let depositAddress: T.String = to;
          let normAmount = new BN(amount.toString()).div(new BN(10).pow(18));
          let apexAmount = Number(normAmount.toFixed(minApexTokenDecimals));
          if (Math.abs(apexAmount) < Number.EPSILON) {
            apexAmount = minApexAmount;
          }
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
                  "Amount": apexAmount,
                  "OMSId": 1,
                  OperatorId: 1,
                  DepositInfo: JSON.stringify({
                    TemplateType: 'Standard',
                    Fullname: account.AccountName,
                    Comments: 'created for BSC Mainnet',
                    Tx: log.transactionHash,
                    Url: `https://bscscan.com/tx/${log.transactionHash}`,
                    DepositAddress: `https://bscscan.com/address/${depositAddress}`,
                    DepositAmount: normAmount.toString(),
                  }),
                  "Status": "New"
                })
                  .then(console.log, console.error)
              ))
              .then(() => (
                contractToken().balanceOf(depositAddress)
                  .then(balance => {
                    let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
                    let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
                    let accountNode = DeployDepositAddressSchedule.getAccount(seedNode, AccountId);
                    let sendBNB = () => (
                      Promise.all([
                        signer(accountNode.privateKey).getGasPrice(),
                        contractToken(accountNode.privateKey).estimateGas.transfer(addressWallet, balance).then(_ => _.mul(2)),
                      ])
                        .then(([gasPrice, gasLimit]) => (
                          Promise.all([
                            gasPrice.mul(gasLimit),
                            jsonRpcProvider().getBalance(depositAddress),
                          ])
                            .then(([gas, balanceBNB]) => gas.sub(balanceBNB))
                            .then(value => {
                              if (value.isNegative() || value.isZero()) {
                                return Promise.resolve();
                              }
                              return 0 ||
                              retryTransaction(signer())((nonce, gasPrice) => (
                                sendTransaction(signer(), {
                                  gasPrice,
                                  to: accountNode.address,
                                  gasLimit,
                                  data: '0x',
                                  nonce,
                                  value,
                                })
                              ))
                                .then(console.log, console.error);
                            })
                        ))
                    );
                    if (balance.lt(minBalanceForSweep))
                      return Promise.resolve();
                    return 0 ||
                    sendBNB()
                      .then(() => (
                        retryTransaction(signer(accountNode.privateKey))((nonce, gasPrice) => (
                          contractToken(accountNode.privateKey).transfer(addressWallet, balance, {nonce, gasPrice})
                        ))
                      ))
                      .then(console.log, console.error);
                  })
              ))
          ));
          promise = promise.catch(console.error);
        }
      } catch (err) {}
    });
    
    promise = promise.catch(console.error);
    promise = promise.then(() => new DS.Promise.ES6(r => setTimeout(r, 5e3)));
    promise.then(next);
  }
});

queryGasPriceSchedule.start();
deployDepositAddressSchedule.start();
processLogsSchedule.start();
//processWithdrawalsSchedule.start();

function sendBNB() {
  retryTransaction(signer())((nonce, gasPrice) => (
    sendTransaction(signer(), {
      gasPrice,
      to: '0x0490cb080aFbC798C0882B65e3cAF02C73f82B26',
      gasLimit: 1e5,
      data: '0x',
      nonce,
      value: ethers.BigNumber.from(2).mul(ethers.BigNumber.from(10).pow(16))
    })
  ))
    .then(console.log, console.error)
    .then(() => console.log('----------------\n-------------------'));
}
function estimateGas() {
  contractToken().estimateGas.transfer('0x0490cb080aFbC798C0882B65e3cAF02C73f82B26', ethers.BigNumber.from(123).mul(ethers.BigNumber.from(10).pow(18)))
    .then(gasLimit => console.log({gasLimit: gasLimit.toString()}))
    .catch(console.error);
}
//setTimeout(estimateGas, 7e3);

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
        new RegExp(`^${'/pwnu/'}`).test(req.path)
      ))
    })(All(
      nonceMiddleware,
      signatureMiddleware,
    )),
  )
);
app.get(httpPath('/public/deposit-address'), Handlers.BEP20.getDepositAddress(entropy));
app.post(httpPath('/private/sweep-token'), Handlers.BEP20.sweepToken(entropy, signer, contractToken, privateKeyWallet, privateKeyOperator));
app.post(httpPath('/public/withdraw'), Handlers.BEP20.withdraw({getAccount, signer, contractToken, privateKeyWallet, privateKeyOperator, rpcApex, wsPlus, tokenDecimals}));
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
app.post('/pwnu/api/user', Handlers.Apex.registerUser(rpcApex, wsPlus, secretKey));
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