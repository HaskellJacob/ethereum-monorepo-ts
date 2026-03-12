import {Schedule} from '@jacob-haskell-curry/ethereum/express/Schedule'
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Deferred} from '@jacob-haskell-curry/core/data-structure/Promise/Deferred'
import {T, TG} from '@jacob-haskell-curry/core'
import {Abi} from '@jacob-haskell-curry/ethereum/Abi'
import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import * as ethers from 'ethers'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'

declare namespace ProcessLogsSchedule {
  interface Store {
    jsonRpcProvider: () => ethers.providers.JsonRpcProvider;
    fromBlock: T.Int;
    updateBlock: (block: T.Int) => void;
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
class ProcessLogsSchedule extends Schedule<ProcessLogsSchedule.Store> {
  constructor(jsonRpcProvider: () => ethers.providers.JsonRpcProvider, updateBlock: (block: T.Int) => void, filter: ProcessLogsSchedule.Filter) {
    let {
      address,
      topics,
      fromBlock,
      blockStep,
      onLoop,
      onBlockBoundary,
      onFindLogs,
    } = filter;
    super({
      identifier: ['ProcessLogsSchedule'],
      store: {
        jsonRpcProvider,
        fromBlock: 0,
        updateBlock,
      },
      onStart: function (this, {next, reject}, store) {
        let promise = new Promise.ES6<ethers.providers.JsonRpcProvider>(resolve => {
          ;(function loop() {
            try {
              let jsonRpcProvider = store.jsonRpcProvider();
              resolve(jsonRpcProvider);
            } catch (err) {
              console.error(err);
              setTimeout(loop, 5e3);
            }
          })();
        });
        promise.then(jsonRpcProvider => {
          let promiseFromBlock: Promise<T.Int>;
          if (TG.Int().guard(fromBlock)) {
            promiseFromBlock = Promise.resolve(fromBlock);
          } else if (TG.String().guard(fromBlock)) {
            promiseFromBlock = Promise.resolve(fromBlock).then(parseInt);
          } else {
            promiseFromBlock = promisify(jsonRpcProvider.getBlockNumber());
          }
          promiseFromBlock
            .then(fromBlock => {store.fromBlock = fromBlock})
        })
          .then(next, reject);
      },
      onStop: function (this) {
        console.log(`Schedule "${this.identifier}" is stopped.`);
      },
      onIterate: function (this: ProcessLogsSchedule, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        let {fromBlock, updateBlock} = store;
        updateBlock(fromBlock);
        Promise.resolve()
          .then(() => store.jsonRpcProvider())
          .then(jsonRpcProvider => (
            promisify(jsonRpcProvider.getBlockNumber())
              .then(maxBlock => {
                let promise = Promise.resolve();
                promise = promise.then(() => new Promise.ES6((next, reject) => {
                  onLoop(fromBlock, next, stop, reject);
                }));
                let toBlock = fromBlock + blockStep - 1;
                if (maxBlock < toBlock) {
                  toBlock = maxBlock;
                  promise = promise.then(() => new Promise.ES6((next, reject) => {
                    onBlockBoundary(fromBlock, next, stop, reject);
                  }));
                }
                promise
                  .then(() => (
                    promisify(jsonRpcProvider.getLogs({
                      fromBlock,
                      toBlock,
                      address,
                      topics,
                    }))
                  ))
                  .then<{err: Error | null; logs: ethers.providers.Log[]}, {err: Error | null; logs: ethers.providers.Log[]}>(
                    logs => ({err: null, logs}), 
                    _ => ({err: new Error(`${_}`), logs: []} as any)
                  )
                  .then(({err, logs}) => {
                    if (!(err instanceof Error)) {
                      store.fromBlock = toBlock + 1;
                    }
                    onFindLogs(err, logs, fromBlock, next, stop, reject);
                  })
              })
          ))
          .catch(reason => (
            Promise.resolve(reason)
              .then(console.error)
              .then(() => Promise.await(r => setTimeout(r, 10e3)))
              .then(next)
          ));
      },
      onWait: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        new Promise.ES6(r => setTimeout(r, 10e3)).then(next);
      },
    });
  }
  init(self: ProcessLogsSchedule) {
  }
}

export {ProcessLogsSchedule}
export default ProcessLogsSchedule