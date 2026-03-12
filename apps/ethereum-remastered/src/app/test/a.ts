

import {T, $, DS} from '@jacob-haskell-curry/core'
import express from 'express'
import * as ethers from 'ethers'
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
let contractToken = (privateKey = privateKeyOperator) => (
  new ethers.Contract(addressToken, IERC20Abi(), signer(privateKey)) as IERC20
);

let ExternalAddress = '0xd6421AD30DF3D31bD6b7C08134aC7c6d55738981';
let Amount = 3.21;
setTimeout(() => {
  contractToken().transfer(ExternalAddress, new BN(Amount).times(new BN(10).pow(tokenDecimals)).toString())
    .then(console.log, console.log);
}, 5e3);