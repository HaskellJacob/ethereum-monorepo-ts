import { WebSocketPlus } from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import { RpcApex } from '@jacob-haskell-curry/ethereum/WebSocket/Rpc/RpcApex'
import WebSocket from 'ws'
import { T, TG, $ } from '@jacob-haskell-curry/core'
import {config} from '@local/config/app/main'
import BN from 'bignumber.js'
import {rpcApex, wsPlusPublicList, wsPlusPublic} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {sha256, Hmac} from 'emn178/sha256'

let apiKey = 'e395395ad30963583591006c8d4ac1ee';
let secret = 'cbe0b5721ba74f6ef578cdfedd4e4fd4';
let nonce = '2';
let userId = '6211';
let signature = sha256.hmac(secret, `${nonce}${userId}${apiKey}`);
let wsPlus = wsPlusPublic();
let auth = {
  apiKey,
  signature,
  userId,
  nonce,
};
console.log(auth);

let permissions = [
  'AuthenticateUser',
  'GetUserInfo',
  'GetUserConfig',
  'GetAccountInfo',
  'GetAccountConfig',
  'GetAccountPositions'
]

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      console.log('--------AuthenticateUser'),
      rpcApex.send(0, 'AuthenticateUser', {
        "APIKey": auth.apiKey,
        "Signature": auth.signature,
        "UserId": auth.userId,
        "Nonce": auth.nonce,
      })(wsPlus.ws)
    ))
    .then(auth => {
      console.log(auth);
      return Promise.resolve();
    })
    .then(() => (
      console.log('--------GetUserConfig'),
      rpcApex.send(0, 'GetUserConfig', {
        OMSId: 1,
        UserId: undefined,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(console.log, console.log)
    ))
    .then(() => (
      console.log('--------GetUserInfo'),
      rpcApex.send(0, 'GetUserInfo', {
        OMSId: 1,
        UserId: undefined,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(console.log, console.log)
    ))
    .catch(console.error)
})();