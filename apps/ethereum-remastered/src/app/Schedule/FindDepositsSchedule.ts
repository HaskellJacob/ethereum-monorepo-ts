import {Schedule} from '@jacob-haskell-curry/ethereum/express/Schedule'
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Deferred} from '@jacob-haskell-curry/core/data-structure/Promise/Deferred'
import {T} from '@jacob-haskell-curry/core'
import {Abi} from '@jacob-haskell-curry/ethereum/Abi'
import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import * as ethers from 'ethers'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'

declare namespace FindDepositsSchedule {
  interface Store {
    jsonRpcProvider: () => ethers.providers.JsonRpcProvider;
  }
  interface Filter extends T.Object.Pick<ethers.providers.Filter, 'address' | 'topics' | 'fromBlock'> {
    blockStep: T.Int;
      onLoop: (
        (block: T.Int,
          next: () => void,
          resolve: () => void,
          reject: (reason: T.Any) => void) =>
          void
      );
      onBlockBoundary: (
        (block: T.Int,
          next: () => void,
          resolve: () => void,
          reject: (reason: T.Any) => void) =>
          void
      );
      onFindLogs: (
        (err: Error | null,
          logs: ethers.providers.Log[],
          block: T.Int,
          next: () => void,
          resolve: () => void,
          reject: (reason: T.Any) => void) =>
        void
      );
  }
}
class FindDepositsSchedule extends Schedule<FindDepositsSchedule.Store> {
  constructor(jsonRpcProvider: () => ethers.providers.JsonRpcProvider, pollPeriod: T.Int) {
    let deferredGasPrice = new Deferred.ES6<void>();
    let gasPrice: ethers.BigNumber;
    super({
      identifier: ['FindDepositsSchedule'],
      store: {
        jsonRpcProvider,
      },
      onStop: function (this) {
        console.log(`Schedule "${this.identifier}" is stopped.`);
      },
      onIterate: function (this: FindDepositsSchedule, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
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
  init(self: FindDepositsSchedule) {
  }
}

export {FindDepositsSchedule}
export default FindDepositsSchedule