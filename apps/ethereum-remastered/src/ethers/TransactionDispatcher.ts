import * as ethers from 'ethers'
import {T, $} from '@jacob-haskell-curry/core'
import {ActionDispatcher} from '@jacob-haskell-curry/ethereum/ActionDispatcher'
let a: ethers.Transaction = $.placeholder();

declare namespace TransactionDispatcher {
  
}
class TransactionDispatcher extends ActionDispatcher {
  constructor(conf: ActionDispatcher.Config) {
    super(conf);
  }

}

let txDispatcher = new TransactionDispatcher({delay: 1e3});
txDispatcher.onStop = function (this: TransactionDispatcher, resolve) {
  console.log('stop');
  setTimeout(resolve, 5e3);
}
let stopDispatcher = txDispatcher.start();
;(function loop0(i = 0) {
  txDispatcher.pushAction(() => (
    T.Promise.await(r => setTimeout(r, 1e3))
      .then(() => console.log(`loop ${i}`))
  ))
    .then(() => console.log(`done ${i}`));
  new Promise(r => setTimeout(r, 1e3)).then(() => loop0(i + 1));
})();
txDispatcher.start();
setTimeout(() => {
  stopDispatcher().then(() => {
    txDispatcher.start();
  });
}, 20e3);