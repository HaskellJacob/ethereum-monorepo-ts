import * as ethers from 'ethers'
import {T, $} from '@jacob-haskell-curry/core'
import {KVPMegaERC20} from '@solidity/erc20-apad/KVPMegaERC20'
import {KVPMegaERC20Abi} from '@solidity/erc20-apad/abi/KVPMegaERC20'
import {Controller} from '@solidity/deposit-key/Controller'
import {ControllerAbi} from '@solidity/deposit-key/abi/Controller'
import {AdminUpgradeabilityProxy} from '@solidity/digau/AdminUpgradeabilityProxy'
import {DIGauImplementationV2} from '@solidity/digau/DIGauImplementationV2'
import {AdminUpgradeabilityProxyAbi} from '@solidity/digau/abi/AdminUpgradeabilityProxy'
import {DIGauImplementationV2Abi} from '@solidity/digau/abi/DIGauImplementationV2'
import {GreenXPlatformToken as STBU} from '@solidity/STBU/GreenXPlatformToken'
import {GreenXPlatformTokenAbi as STBUAbi} from '@solidity/STBU/abi/GreenXPlatformToken'
import { promisify } from '@jacob-haskell-curry/ethereum/util/common'
import * as common from '@jacob-haskell-curry/ethereum/ethers/common'

let jsonRpcProviderUrl = 'http://127.0.0.1:7545';
jsonRpcProviderUrl = 'https://bsc-dataseed1.binance.org/'
jsonRpcProviderUrl = 'https://data-seed-prebsc-1-s1.binance.org:8545/';
let privateKeyDeployer = 'e2a92d8d3509b5502e3c9901d95fee23a43a77d86c16c9bd56fad54fc7d870c9';
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(jsonRpcProviderUrl);
let signer = new ethers.Wallet(privateKeyDeployer, jsonRpcProvider);
let addressController = '0x3d9E48958AeFA4C3e4E0DBE5D21c8bB0ee3c0f6C';
let addressDIGAU = '0x719e35942878ef69291b7217f95a445d05e72d8d';
let addressSTBU = '0xB06eBB50CC1f1Bdf498BE77b93EF91065E976117';
let addressERC20Apad = '0x63f69E75FBa42FE3FB9b5C903843588dF1C8c868';
let erc20Apad = new ethers.Contract(addressERC20Apad, KVPMegaERC20Abi(), signer) as KVPMegaERC20;
let contractController = new ethers.Contract(addressController, ControllerAbi(), signer) as Controller;
let digau = new ethers.Contract(addressDIGAU, DIGauImplementationV2Abi(), signer) as DIGauImplementationV2;
let digauProxy = new ethers.Contract(addressDIGAU, AdminUpgradeabilityProxyAbi(), signer) as AdminUpgradeabilityProxy;
let stbu = new ethers.Contract(addressSTBU, STBUAbi(), signer) as STBU;

let retryPeriod = 20e3;
let confirmations = 1;
let initialGasPrice: ethers.BigNumberish = 1;
let retryTransaction = common.retryTransaction({
  signer,
  retryPeriod,
  confirmations,
  getInitialGasPrice: () => Promise.resolve(initialGasPrice),
  updateGasPrice: gasPrice => signer.provider.getGasPrice(),
});

let methods = {
  ERC20Apad: {
    KPVMegaERC20: {
      mint: () => {
        Promise.all([
          signer.provider.getGasPrice(),
          signer.getTransactionCount(),
        ])
          .then(([gasPrice, nonce]) => (
            erc20Apad.mint('0x0490cb080aFbC798C0882B65e3cAF02C73f82B26', ethers.BigNumber.from('10').pow(18).mul('19185000'), {gasPrice, nonce})
          ))
          .then(console.log, console.log);
      },
    }
  },
  DepositKey: {
    Controller: {
      createDepositKey: () => {
        let index = 3;
        contractController.createDepositKey(index)
          .then(console.log, console.log);
      },
      getDepositKey: () => {
        let index = 3;
        contractController.getDepositKey(index)
          .then(console.log, console.log);
      },
    }
  },
  DIGAU: {
    AdminUpgradeabilityProxy: {
      implementation: () => {
        digauProxy.implementation()
          .then(console.log, console.log);
      },
      freeze: () => {
        signer.getTransactionCount()
          .then(nonce => digau.unfreeze('0x0490cb080aFbC798C0882B65e3cAF02C73f82B26', {nonce, gasPrice: 1e9}))
          .then(_ => (console.log(_), _))
          .then(tx => tx.wait(1))
          .then(console.log, console.log);
      },
      wipeFrozenAddress: () => {
        signer.getTransactionCount()
          .then(nonce => digau.wipeFrozenAddress('0x0490cb080aFbC798C0882B65e3cAF02C73f82B26', {nonce}))
          .then(_ => (console.log(_), _))
          .then(tx => tx.wait(1))
          .then(console.log, console.log);
      },
      getTransaction: () => {
        signer.provider.getTransaction('0xaa45ab03a45db7c19fce9bcb0e07f74d4c8ba24da49cd1d7461cc3ef952ca0e1')
          .then(console.log, console.log);
      },
      getNonce: () => {
        T.Promise.all(
            promisify(signer.getTransactionCount()),
            promisify(signer.getTransactionCount('pending')),
        )
          .then(([all, pending]) => ({all, pending}))
          .then(console.log, console.log);
      },
      sendTransaction: () => {
        let gasPrice = 2e9;
        signer.getChainId()
          .then(chainId => (
            signer.signTransaction({
              type: 2,
              chainId,
              to: '0x719e35942878ef69291b7217f95a445d05e72d8d',
              from: signer.address,
              nonce: 69,
              maxFeePerGas: gasPrice,
              maxPriorityFeePerGas: gasPrice,
              gasLimit: 38043,
              data: '0x45c8b1a60000000000000000000000000490cb080afbc798c0882b65e3caf02c73f82b26',
            })
          ))
          .then(tx => signer.provider.sendTransaction(tx))
          .then(console.log, console.log)
      },
      signTransaction: () => {
        signer.signTransaction({
          to: '0x719e35942878ef69291b7217f95a445d05e72d8d',
          from: signer.address,
          nonce: 69,
          data: '0x45c8b1a60000000000000000000000000490cb080afbc798c0882b65e3caf02c73f82b26',
        })
          .then(console.log, console.log)
      },
      estimateGas: () => {
        digau.estimateGas.unfreeze('0x0490cb080aFbC798C0882B65e3cAF02C73f82B26')
          .then(gas => gas.toString())
          .then(console.log, console.log)
      }
    }
  },
  StoboxUtility: {
    STBU: {
      mint: () => {
        let amount = ethers.BigNumber.from('288000000').mul(ethers.BigNumber.from(10).pow(18));
        stbu.mint(amount)
          .then(console.log, console.log);
      },
      safeMint: () => {
        let amount = ethers.BigNumber.from('288000000').mul(ethers.BigNumber.from(10).pow(18));
        retryTransaction((nonce, gasPrice) => (
          stbu.mint(amount, {gasPrice, nonce})
        ))
          .then(resp => {
            console.log('-----------')
            console.log({resp});
          })
          .catch(console.error)
          //.then(console.log, console.log);
      },
      safeRemoveManager: () => {
        let manager = '0x335E85277255D14f8742af46eF0955DeC5071d36';
        retryTransaction((nonce, gasPrice) => (
          stbu.removeManager(manager, {gasPrice, nonce})
        ))
          .then(console.log)
          .catch(console.error);
      },
      safeAddManager: () => {
        let maxBurn = ethers.BigNumber.from('288000000').mul(ethers.BigNumber.from(10).pow(18));
        let maxMint = ethers.BigNumber.from('288000000').mul(ethers.BigNumber.from(10).pow(18));
        let manager = '0x9c109582B553D73665C8Ec7Fc3c911F3c66ADa4c';
        retryTransaction((nonce, gasPrice) => (
          stbu.addManager(maxBurn, maxMint, manager, {gasPrice, nonce})
        ))
          .then(resp => {
            console.log('-----------')
            console.log({resp});
          })
          .catch(console.error)
      },
      addManager: () => {
        let maxBurn = ethers.BigNumber.from('288000000').mul(ethers.BigNumber.from(10).pow(18));
        let maxMint = ethers.BigNumber.from('288000000').mul(ethers.BigNumber.from(10).pow(18));
        let manager = '0x335E85277255D14f8742af46eF0955DeC5071d36';
        stbu.addManager(maxBurn, maxMint, manager)
          .then(console.log, console.error)
      },
      removeManager: () => {
        let manager = '0x335E85277255D14f8742af46eF0955DeC5071d36';
        stbu.removeManager(manager)
          .then(console.log, console.log);
      },
      changeTreasury: () => {
        let treasury = '0x9c109582B553D73665C8Ec7Fc3c911F3c66ADa4c';
        stbu.changeTreasury(treasury,{gasPrice:1e9})
          .then(console.log, console.log);
      },
      claim: () => {
        //let treasury = '0x335E85277255D14f8742af46eF0955DeC5071d36';
        stbu.claim()
          .then(console.log, console.log);
      },
      unfreeze: () => {
        let target = '0x335E85277255D14f8742af46eF0955DeC5071d36';
        stbu.unfreeze(target)
          .then(console.log, console.log);
      },
      pause: () => {
        stbu.pause({gasPrice: 6e9, nonce: 120})
          .then(console.log, console.log);
      },
      sendEther: () => {
        let value = ethers.utils.parseEther('0.0001');
        //console.log({value: value.toString()});
        signer.sendTransaction({
          to: signer.address,
          value,
        })
          .then(console.log, console.log)
      }
    }
  },
};

methods['ERC20Apad']['KPVMegaERC20']['mint']();
//methods['DIGAU']['AdminUpgradeabilityProxy']['getNonce']();