import * as ethers from 'ethers'
import {T, $} from '@jacob-haskell-curry/core'

declare namespace RetryTransaction {
  interface Config {
    signer: ethers.Wallet, 
    updateGasPrice: (gasPrice: ethers.BigNumber) => Promise<ethers.BigNumber>,
    getInitialGasPrice: () => Promise<ethers.BigNumberish>, 
    onError?: (err: T.Any) => void, 
    onSendTx?: (tx: ethers.providers.TransactionResponse) => void,
    retryPeriod?: T.Int,
    confirmations?: T.Int, 
    attempts?: T.Int
  }
}
let retryTransaction: (
  (conf: RetryTransaction.Config) => 
  (sendTx: (nonce: ethers.BigNumberish, gasPrice: ethers.BigNumberish) => Promise<ethers.ethers.providers.TransactionResponse>) =>
  Promise<ethers.ethers.providers.TransactionResponse>
);
retryTransaction = (
  ({signer, updateGasPrice, getInitialGasPrice, onError = console.log, onSendTx = console.log, retryPeriod = 20e3, confirmations = 1, attempts = 3}) => 
  sendTx => 
  new Promise<{isConfirmed: T.Bool; tx: ethers.ethers.providers.TransactionResponse}>((resolve, reject) => {
    Promise.all([
      signer.getTransactionCount(),
      getInitialGasPrice(),
    ])
      .then(([nonce, initialGasPrice]) => sendTx(nonce, initialGasPrice))
      .then(tx => {
        let {chainId, to, from, nonce, maxFeePerGas, maxPriorityFeePerGas, gasLimit, data, hash} = tx;
        console.log({chainId, to, from, nonce, maxFeePerGas, maxPriorityFeePerGas, gasLimit, data, hash});
        tx.wait(confirmations)
          .then(
            () => resolve({isConfirmed: true, tx}), 
            reject
          );
        setTimeout(() => resolve({isConfirmed: false, tx}), retryPeriod);
      })
      .catch(reject);
  })
    .then(state => (
      state.isConfirmed ?
      Promise.resolve(state.tx) :
      new Promise<ethers.ethers.providers.TransactionResponse>((resolve, reject) => {
        let maxAttempts = attempts;
        ;(function loop0(tx: ethers.ethers.providers.TransactionResponse = state.tx, gasPrice = state.tx.maxFeePerGas!, attempts = 1) {
          try {
            if (attempts > maxAttempts) {
              reject(new Error(`The transaction failed to be sent after ${maxAttempts} attempts.`))
            } else {
              updateGasPrice(gasPrice)
                .catch(() => gasPrice)
                .then(gasPrice => {
                  if (tx.maxFeePerGas) {
                    tx.maxFeePerGas = gasPrice;
                  }
                  if (tx.maxPriorityFeePerGas) {
                    tx.maxPriorityFeePerGas = tx.maxFeePerGas;
                  }
                  return 0 ||
                  signer.signTransaction({
                    type: 2,
                    chainId: tx.chainId,
                    to: tx.to,
                    from: tx.from,
                    nonce: tx.nonce,
                    maxFeePerGas: tx.maxFeePerGas,
                    maxPriorityFeePerGas: tx.maxPriorityFeePerGas,
                    gasLimit: tx.gasLimit,
                    data: tx.data,
                  })
                    .then(tx => signer.provider.sendTransaction(tx))
                    .catch(reason => (onError(reason), tx))
                    .then(tx => {
                      //let {chainId, to, from, nonce, maxFeePerGas, maxPriorityFeePerGas, gasLimit, data, hash} = tx;
                      //console.log({chainId, to, from, nonce, maxFeePerGas, maxPriorityFeePerGas, gasLimit, data, hash});
                      onSendTx(tx);
                      tx.wait(confirmations).then(() => resolve(tx), reject);
                      let timeout0 = setTimeout(() => loop0(tx, gasPrice, attempts + 1), retryPeriod);
                      resolve = (
                        $.applyL(resolve)
                        ((resolve): typeof resolve => value => {
                          resolve(value);
                          clearTimeout(timeout0);
                        })
                      );
                    })
                })
                .catch(reject);
            }
          } catch (err) {
            reject(err);
          }
        })();
      })
    ))
);

declare namespace SendTransaction {
  interface Options {
    gasPrice: ethers.BigNumberish;
    to: string;
    gasLimit: ethers.BigNumberish;
    data: string;
    nonce: ethers.BigNumberish;
    value: ethers.BigNumberish;
  }
}
let sendTransaction: (signer: ethers.Wallet, opts: SendTransaction.Options) => Promise<ethers.providers.TransactionResponse>;
sendTransaction = (signer, {gasPrice, to, gasLimit, data, nonce, value}) => (
  signer.getChainId()
    .then(chainId => (
      signer.signTransaction({
        type: 2,
        chainId,
        to,
        from: signer.address,
        nonce,
        maxFeePerGas: gasPrice,
        maxPriorityFeePerGas: gasPrice,
        gasLimit,
        data,
        value,
      })
    ))
    .then(tx => signer.provider.sendTransaction(tx))
);

let retryPeriod = 60e3;
let confirmations = 1;
let defaultRetryTransaction = (signer: ethers.Wallet) => retryTransaction({
  signer,
  retryPeriod,
  confirmations,
  getInitialGasPrice: () => signer.provider.getGasPrice(),
  updateGasPrice: gasPrice => signer.provider.getGasPrice(),
});

export {
  retryTransaction,
  defaultRetryTransaction,
  sendTransaction,
}