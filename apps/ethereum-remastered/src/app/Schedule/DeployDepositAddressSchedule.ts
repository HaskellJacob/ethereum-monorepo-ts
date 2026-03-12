import {Schedule} from '@jacob-haskell-curry/ethereum/express/Schedule'
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {T} from '@jacob-haskell-curry/core'
import {Abi} from '@jacob-haskell-curry/ethereum/Abi'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import * as ethers from 'ethers'
import {QueryGasPriceSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/QueryGasPriceSchedule'
import {Controller} from '@solidity/deposit-key/Controller'
import {ControllerAbi} from '@solidity/deposit-key/abi/Controller'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import * as common from '@jacob-haskell-curry/ethereum/ethers/common'

let retryPeriod = 60e3;
let confirmations = 1;
let retryTransaction = (signer: ethers.Wallet) => common.retryTransaction({
  signer,
  retryPeriod,
  confirmations,
  getInitialGasPrice: () => signer.provider.getGasPrice(),
  updateGasPrice: gasPrice => signer.provider.getGasPrice(),
});

let zeroAddress = Hex.decode(new Hex('0x0000000000000000000000000000000000000000'));

declare namespace DeployDepositAddressSchedule {
  interface Store {
    entropy: Uint8Array;
    signer: () => ethers.Wallet;
    promiseGasPrice: Promise<ethers.BigNumber>;
  }
}
class DeployDepositAddressSchedule extends Schedule<DeployDepositAddressSchedule.Store> {
  private accountsByIndex: T.Object.Record<[index: T.Int][0], [accountNode: ethers.utils.HDNode, timestamp: T.Int]>;
  private seedNode: ethers.utils.HDNode;
  private contractController: () => Controller;
  constructor(
    dependants: [QueryGasPriceSchedule], 
    signer: () => ethers.Wallet, 
    expiryTime: T.Int, 
    deployGasLimit: ethers.BigNumber,
    addressController: T.String, 
    entropy = Abi.randomBytes(32)
  ) {
    let [queryGasPriceSchedule] = dependants;
    super({
      identifier: ['DeployDepositAddressSchedule'],
      store: {
        signer,
        entropy,
        promiseGasPrice: queryGasPriceSchedule.store.promiseGasPrice,
      },
      onStart: function (this, {next}) {
        this.depend(...dependants);
        next();
      },
      onStop: function (this) {
        console.log(`Schedule "${this.identifier}" is stopped.`);
      },
      onIterate: function (this: DeployDepositAddressSchedule, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        let {contractController} = this;
        let currentTimestamp = Date.now();
        let promise = queryGasPriceSchedule.store.promiseGasPrice;
        let removeThunks: (() => void)[] = [];
        for (let index in this.accountsByIndex) {
          console.log({index});
          let [accountNode, timestamp] = this.accountsByIndex[index];
          let accountWallet = new ethers.Wallet(accountNode.privateKey, signer().provider);
          let iAccount = parseInt(index);
          if (timestamp + expiryTime < currentTimestamp) {
            removeThunks.push(() => {this.removeAccount(iAccount)})
          } else {
            promise = promise.then(gasPrice => (
              Promise.resolve().then(signer).then(signer => (
                promisify(signer.provider.getBalance(accountNode.address))
              ))
                .then(balance => {
                  let promise = Promise.resolve();
                  if (deployGasLimit.mul(gasPrice).lte(balance)) {
                    // deploy
                    promise = promise.then(() => (
                      Promise.resolve().then(contractController).then(contractController => (
                        promisify(contractController.getDepositKey(iAccount))
                          .then(address => {
                            if (Hex.decode(new Hex(address)).eq(zeroAddress)) {
                              return (
                                promisify(
                                  accountWallet.getBalance()
                                    .then(balance => (
                                      retryTransaction(accountWallet)((nonce) => (
                                        accountWallet.sendTransaction({
                                          to: signer().address,
                                          value: balance.sub(gasPrice.mul(3e4)),
                                          nonce,
                                        })
                                      ))
                                    ))
                                )
                                  .then(console.log)
                                  .then(() => promisify(
                                    retryTransaction(signer())((nonce, gasPrice) => (
                                      contractController.createDepositKey(iAccount, {nonce, gasPrice})
                                    ))
                                  ))
                                  .then(console.log)
                                  .then(() => {
                                    removeThunks.push(() => {this.removeAccount(iAccount)});
                                  })
                              );
                            }
                            return Promise.resolve();
                          })
                      ))
                    ));
                  }
                  return promise.then(() => gasPrice);
                })
            ));
          }
        }
        promise
          .then(gasPrice => {
            removeThunks.forEach(thunk => thunk());
            return gasPrice;
          })
          //.then(gasPrice => console.log({index, indexWait, address: this.getAccount(index), gasPrice: gasPrice.toString()}), console.error)
          .catch(console.error)
          .then(() => new Promise.ES6(r => setTimeout(r, 10e3)))
          .then(next);
      },
      onWait: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        new Promise.ES6(r => setTimeout(r, 10e3)).then(next);
      },
    });
    this.accountsByIndex = {};
    let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
    this.seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
    this.contractController = () => new ethers.Contract(addressController, ControllerAbi(), signer()) as Controller;
  }
  init(self: DeployDepositAddressSchedule) {
    this.accountsByIndex = self.accountsByIndex;
    this.seedNode = self.seedNode;
    this.contractController = self.contractController;
    this.addAccount = self.addAccount;
    this.removeAccount = self.removeAccount;
    this.getAccount = self.getAccount;
  }
  addAccount(index: T.Int, timestamp: T.Int = Date.now()) {
    this.accountsByIndex[index] = [this.getAccount(index), timestamp];
  }
  removeAccount(index: T.Int) {
    delete this.accountsByIndex[index];
  }
  getAccount(index: T.Int): [accountNode: ethers.utils.HDNode][0] {
    return this.seedNode.derivePath(`m/44'/60'/0'/0/${index}`);
  }
  static getSeed(entropy: Uint8Array): [seedNode: ethers.utils.HDNode ][0] {
    let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
    let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
    return seedNode;
  }
  static getAccount(seedNode: ethers.utils.HDNode, index: T.Int): [accountNode: ethers.utils.HDNode][0] {
    return seedNode.derivePath(`m/44'/60'/0'/0/${index}`);
  }
}

export {DeployDepositAddressSchedule}
export default DeployDepositAddressSchedule