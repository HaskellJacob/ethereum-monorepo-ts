import {Schedule} from '@jacob-haskell-curry/ethereum/express/Schedule'
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Deferred} from '@jacob-haskell-curry/core/data-structure/Promise/Deferred'
import {T} from '@jacob-haskell-curry/core'
import {Abi} from '@jacob-haskell-curry/ethereum/Abi'
import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import * as ethers from 'ethers'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'

declare namespace QueryGasPriceSchedule {
  interface Store {
    jsonRpcProvider: () => ethers.providers.JsonRpcProvider;
    promiseGasPrice: Promise<ethers.BigNumber>;
  }
}
class QueryGasPriceSchedule extends Schedule<QueryGasPriceSchedule.Store> {
  constructor(jsonRpcProvider: () => ethers.providers.JsonRpcProvider, pollPeriod: T.Int) {
    let deferredGasPrice = new Deferred.ES6<void>();
    let gasPrice: ethers.BigNumber;
    super({
      identifier: ['QueryGasPriceSchedule'],
      store: {
        jsonRpcProvider,
        promiseGasPrice: deferredGasPrice.promise.then(() => gasPrice),
      },
      onStop: function (this) {
        console.log(`Schedule "${this.identifier}" is stopped.`);
      },
      onIterate: function (this: QueryGasPriceSchedule, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        Promise.resolve().then(() => store.jsonRpcProvider()).then(jsonRpcProvider => (
          promisify(jsonRpcProvider.getGasPrice())
        ))
          .then(
            _ => (gasPrice = _, deferredGasPrice.resolve()),
            console.error
          )
          .then(() => new Promise.ES6(r => setTimeout(r, pollPeriod)))
          .then(next);
      },
      onWait: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        new Promise.ES6(r => setTimeout(r, 10e3)).then(next);
      },
    });
  }
  init(self: QueryGasPriceSchedule) {
  }
}

export {QueryGasPriceSchedule}
export default QueryGasPriceSchedule