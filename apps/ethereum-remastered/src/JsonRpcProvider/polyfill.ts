import * as ethers from 'ethers'
import {T, $, TG} from '@jacob-haskell-curry/core'

let pollLogs: 
  (rpcProvider: ethers.providers.JsonRpcProvider,
    filter: T.Object.Pick<ethers.providers.Filter, 'address' | 'topics' | 'fromBlock'> & {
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
  }) => 
  Promise<void>;
pollLogs = (rpcProvider, {address, topics, fromBlock, blockStep, onLoop, onBlockBoundary, onFindLogs}) => (
  new Promise((resolve, reject) => {
    let promiseFromBlock: Promise<T.Int>;
    if (TG.Number().guard(fromBlock)) {
      promiseFromBlock = Promise.resolve(fromBlock);
    } else if (TG.String().guard(fromBlock)) {
      promiseFromBlock = Promise.resolve(fromBlock).then(parseInt);
    } else {
      promiseFromBlock = rpcProvider.getBlockNumber();
    }
    promiseFromBlock
      .then(fromBlock => {
        ;(function loop(fromBlock: T.Int) {
          rpcProvider.getBlockNumber()
            .then(maxBlock => {
              let promise = Promise.resolve();
              promise = promise.then(() => new Promise((next, reject) => {
                onLoop(fromBlock, next, resolve, reject);
              }));
              let toBlock = fromBlock + blockStep - 1;
              if (maxBlock < toBlock) {
                toBlock = maxBlock;
                promise = promise.then(() => new Promise((next, reject) => {
                  onBlockBoundary(fromBlock, next, resolve, reject);
                }));
              }
              let next = () => loop(fromBlock);
              promise
                .then(() => (
                  rpcProvider.getLogs({
                    fromBlock,
                    toBlock,
                    address,
                    topics,
                  })
                ))
                .then<{err: Error | null; logs: ethers.providers.Log[]}, {err: Error | null; logs: ethers.providers.Log[]}>(logs => ({err: null, logs}), _ => ({err: new Error(`${_}`), logs: []}))
                .then(({err, logs}) => {
                  if (!(err instanceof Error)) {
                    next = () => loop(toBlock + 1);
                  }
                  onFindLogs(err, logs, fromBlock, next, resolve, reject);
                })
            })
        })(fromBlock);
      })
      .catch(reject);
  })
);
declare module 'ethers' {
  namespace providers {
    interface JsonRpcProvider {
      pollLogs: (
        (filter: T.Object.Pick<ethers.providers.Filter, 'address' | 'topics' | 'fromBlock'> & {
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
        }) => 
        Promise<void>
      );
    }
  }
}
ethers.providers.JsonRpcProvider.prototype.pollLogs = function (this: ethers.providers.JsonRpcProvider, filter) {
  return pollLogs(this, filter);
}