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
import * as fs from 'fs'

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
} = config.config();
let entropy = Hex.decode(new Hex(_entropy));
let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
let indicesByDepositAddress: Record<[depositAddress: T.String][0], [index: T.Int][0]> = {};

function initSync() {
  for (let i = 0; i < 2e4; i++) {
    let depositAddress = DeployDepositAddressSchedule.getAccount(seedNode, i).address.toLowerCase();
    indicesByDepositAddress[depositAddress] = i;
    if (i % 1e3 == 0)
      console.log(i);
  }
  console.log(indicesByDepositAddress);
  let blobpathDepositAddresses = 'bep20-deposit-addresses.json';
  fs.writeFileSync(blobpathDepositAddresses, JSON.stringify(indicesByDepositAddress, null, 2));
}

function init() {
  return 0 ||
  new T.Promise.ES6<void>((resolve, reject) => {
    let n = 2e4;
    let j = 10;
    ;(function loop0(i = 0, next0 = () => loop0(i + j)): void {
      try {
        let h = i;
        let k = i + j;
        for (; h < k; h++) {
          if (h < n) {
            let depositAddress = DeployDepositAddressSchedule.getAccount(seedNode, h).address.toLowerCase();
            indicesByDepositAddress[depositAddress] = h;
          } else {
            break;
          }
        }
        console.log(h);
        if (h ^ n) {
          //next0();
          T.Promise.await(r => setTimeout(r, 1e2)).then(next0).catch(reject);
        } else {
          resolve();
        }
      } catch (err) {
        reject(err);
      }
    })();
  })
    .then(() => {
      console.log(indicesByDepositAddress);
      let blobpathDepositAddresses = 'bep20-deposit-addresses.json';
      fs.writeFileSync(blobpathDepositAddresses, JSON.stringify(indicesByDepositAddress, null, 2));
    });
}

init()
  .then(
    () => {
      console.log('It is initialized.');
    },
    console.error
  );