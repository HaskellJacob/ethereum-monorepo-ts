import * as ethers from 'ethers'
import {T, $} from '@jacob-haskell-curry/core'
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Deployer} from '@jacob-haskell-curry/ethereum/Deployer'
import * as factory from '@jacob-haskell-curry/ethereum/script/factory'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import {DIGauImplementationV2} from '@solidity/digau/DIGauImplementationV2'
import {AdminUpgradeabilityProxy} from '@solidity/digau/AdminUpgradeabilityProxy'
import {DIGauImplementationV2Abi} from '@solidity/digau/abi/DIGauImplementationV2'
import {AdminUpgradeabilityProxyAbi} from '@solidity/digau/abi/AdminUpgradeabilityProxy'

let Deployment: <T>(promise: globalThis.Promise<T>) => Promise<T>;
Deployment = promise => new Promise.ES6((r0, r1) => promise.then(r0, r1));

interface BaseDeployments {
  [identifier: string]: ((signer: ethers.Wallet) => Promise<Record<string, ethers.Contract>>)[];
}

let deployer = new Deployer({msDelay: 1e3});
let deployments = $.extend<BaseDeployments>()({
  DepositKey: [
    (signer) => {
      let gasPrice = `0x${Number(`${1e9}`).toString(16)}`;
      let wallet = '0x0490cb080aFbC798C0882B65e3cAF02C73f82B26';
      let token = '0x4f759B70E8850fcCDe0f2A8CD4ACf391Ad7698Dc';
      return (
        promisify(signer.provider.getGasPrice())
          .then(gasPrice => (
            deployer.deploy({
              Controller: () => Deployment(factory.DepositKey.Controller(signer).deploy(wallet, token, {gasPrice}))
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    }
  ],
  ERC20: [
    (signer) => {
      let gasPrice = `0x${Number(`${5e9}`).toString(16)}`;
      let name = 'Klaytn';
      let symbol = 'KLYT';
      let decimals = 18;
      let initialBalance = 123456789;
      let tokenOwner = signer.address;
      return (
        promisify(signer.provider.getGasPrice())
          .then(gasPrice => (
            deployer.deploy({
              Coin: () => Deployment(factory.ERC20.Coin(signer).deploy(name, symbol, decimals, initialBalance, tokenOwner, {gasPrice}))
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    }
  ],
  ERC20Apad: [
    (signer) => {
      let gasPrice = `0x${Number(`${5e9}`).toString(16)}`;
      let name = 'KSGEMS Tokens';
      let symbol = 'KSGEMS';
      let decimals = 18;
      let capacity = ethers.BigNumber.from('10').pow(decimals).mul('19185000');
      let jsonKVPs = JSON.stringify([
        {key: 'ISSUER', value: 'KS DIGITAL PTE.LTD.'},
        {key: 'SECURITY_TOKENS_BEING_OFFERED', value: 'KSGEMS Tokens'},
        {key: 'NUMBER_OF_SECURITY_TOKENS_OFFERED', value: '19185000'},
        {key: 'OFFERING_PRICE_PER_TOKEN', value: '1.00 USD'},
        {key: 'LISTING', value: 'GreenX Digital Asset Exchange'},
        {key: 'VOTING_RIGHTS', value: 'false'},
        {key: 'REFERENCE_DOCUMENT', value: 'KSGEMS STO Information Memorandum dated 4 September 2024'},
        {key: 'UNDERLYING_ASSETS', value: '28 high-quality gemstones, totaling 498.04 carats'},
        {key: 'CUSTODY_HOLDER', value: 'UBB'},
        {key: 'ESTIMATED_VALUATION', value: '24,314,608 USD'},
        {key: 'OFFERING_DISCOUNT', value: '21.02%'},
        {key: 'ESTIMATED_NET_VALUE', value: '19,185,020 USD'},
      ]);
      return (
        promisify(signer.provider.getGasPrice())
          .then(gasPrice => (
            deployer.deploy({
              KSGEMS: () => Deployment(factory.ERC20Apad.KSGEMS(signer).deploy(name, symbol, decimals, capacity, jsonKVPs, {gasPrice}))
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    },
    (signer) => {
      let gasPrice = `0x${Number(`${5e9}`).toString(16)}`;
      let name = 'KSGEMS Tokens';
      let symbol = 'KSGEMS';
      let decimals = 18;
      let capacity = ethers.BigNumber.from('10').pow(decimals).mul('19185000');
      let jsonKVPs = JSON.stringify([
        {key: 'Issuer', value: 'KS DIGITAL PTE.LTD.'},
        {key: 'OfferingPrice', value: '1.00 USD'},
        {key: 'ReferenceDocument', value: 'KSGEMS STO Information Memorandum dated 4 September 2024'},
        {key: 'UnderlyingAssets', value: '28 high-quality gemstones, totaling 498.04 carats'},
        {key: 'CustodyHolder', value: 'UBB'},
        {key: 'EstimatedValuation', value: '24,314,608 USD'},
        {key: 'OfferingDiscount', value: '21.02%'},
        {key: 'EstimatedNetValue', value: '19,185,020 USD'},
      ]);
      return (
        promisify(signer.provider.getGasPrice())
          .then(gasPrice => (
            deployer.deploy({
              KVPMegaERC20: () => Deployment(factory.ERC20Apad.KVPMegaERC20(signer).deploy(name, symbol, decimals, capacity, jsonKVPs, {gasPrice}))
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    },
  ],
  DIGAU: [
    (signer) => {
      let initialBalance = ethers.BigNumber.from('123456789').mul(ethers.BigNumber.from('10').pow('18'));
      let proxyAdmin = '0x0490cb080aFbC798C0882B65e3cAF02C73f82B26';
      let tokenOwner = signer.address;
      let assetProtectionRole = tokenOwner;
      return (
        promisify(signer.provider.getGasPrice())
          .then(gasPrice => (
            deployer.deploy({
              DIGauImplementationV2: () => T.Promise.resolve({address: '0x3b0e9d38bca65a0914eb51706f8279a06efeb824'} as ethers.Contract),
              AdminUpgradeabilityProxy: () => T.Promise.resolve({address: '0x719e35942878ef69291b7217f95a445d05e72d8d'} as ethers.Contract)
            })
            /*deployer.deploy({
              DIGauImplementationV2: () => Deployment(factory.DIGAU.DIGauImplementationV2(signer).deploy({gasPrice}))
            })
              .then(deploy => (
                deploy({
                  AdminUpgradeabilityProxy: ({DIGauImplementationV2}) => (
                    T.Promise.await(r => setTimeout(r, 20e3))
                      .then(() => Deployment(factory.DIGAU.AdminUpgradeabilityProxy(signer).deploy(DIGauImplementationV2.address, {gasPrice})))
                  ),
                })
              ))*/
              .then(deploy => (
                deploy({
                  initialize: ({AdminUpgradeabilityProxy}) => {
                    let digau = new ethers.Contract(AdminUpgradeabilityProxy.address, DIGauImplementationV2Abi(), signer) as DIGauImplementationV2;
                    let digauProxy = new ethers.Contract(AdminUpgradeabilityProxy.address, AdminUpgradeabilityProxyAbi(), signer) as AdminUpgradeabilityProxy;
                    return 0 ||
                    T.Promise.await(r => setTimeout(r, 10e3))
                      .then(() => Deployment(
                        signer.getTransactionCount()
                          .then(nonce => digauProxy.changeAdmin(proxyAdmin, {nonce, gasPrice: 6e9}))
                          .then(_ => (console.log(_), _))
                          .then(tx => tx.wait(1))
                      ))
                      .then(console.log, console.log)
                      .then(() => T.Promise.await(r => setTimeout(r, 10e3)))
                      .then(() => Deployment(
                        signer.getTransactionCount()
                          .then(nonce => digau.initialize({nonce, gasPrice: 6e9}))
                          .then(_ => (console.log(_), _))
                          .then(tx => tx.wait(1))
                      ))
                      .then(console.log, console.log)
                      .then(() => T.Promise.await(r => setTimeout(r, 10e3)))
                      .then(() => Deployment(
                        signer.getTransactionCount()
                          .then(nonce => digau.setAssetProtectionRole(assetProtectionRole, {nonce, gasPrice: 6e9}))
                          .then(_ => (console.log(_), _))
                          .then(tx => tx.wait(1))
                      ))
                      .then(console.log, console.log)
                      .then(() => T.Promise.await(r => setTimeout(r, 10e3)))
                      .then(() => Deployment(
                        signer.getTransactionCount()
                          .then(nonce => digau.increaseSupply(initialBalance, {nonce, gasPrice: 6e9}))
                          .then(_ => (console.log(_), _))
                          .then(tx => tx.wait(1))
                      ))
                      .then(console.log, console.log)
                      .then(() => digau)
                  }
                })
              ))
              .then(deploy => (
                deploy({})
              ))
          ))
      );
    }
  ],
  StoboxUtility: [  
    (signer) => {
      let gasPrice = `0x${Number(`${5e9}`).toString(16)}`;
      let name = 'Green-X Corp Platform Token';
      let symbol = 'GX';
      let minSupply = ethers.BigNumber.from('1').mul(ethers.BigNumber.from(10).pow(18));
      let maxSupply = ethers.BigNumber.from('288000000').mul(ethers.BigNumber.from(10).pow(18));
      return (
        promisify(signer.provider.getGasPrice())
          .then(gasPrice => (
            gasPrice = ethers.BigNumber.from(1e9),
            deployer.deploy({
              STBU: () => Deployment(factory.StoboxUtility.GreenXPlatformToken(signer).deploy(name, symbol, maxSupply, minSupply, {gasPrice}))
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    },
    (signer) => {
      let gasPrice = `0x${Number(`${5e9}`).toString(16)}`;
      let name = 'Stobox Token v.2';
      let symbol = 'STBU';
      let minSupply = '10000';
      let maxSupply = '20000';
      return (
        promisify(signer.provider.getGasPrice())
          .then(gasPrice => (
            deployer.deploy({
              STBU: () => Deployment(factory.StoboxUtility.STBU(signer).deploy(name, symbol, maxSupply, minSupply, {gasPrice}))
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    }
  ],
});
let deployment = deployments['ERC20Apad'][0];

let jsonRpcProviderUrl = 'https://public-en-baobab.klaytn.net';
jsonRpcProviderUrl = 'http://127.0.0.1:7545';
jsonRpcProviderUrl = 'https://bsc-dataseed1.binance.org/';
jsonRpcProviderUrl = 'https://data-seed-prebsc-1-s1.binance.org:8545/';
let privateKeyDeployer = 'e2a92d8d3509b5502e3c9901d95fee23a43a77d86c16c9bd56fad54fc7d870c9';
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(jsonRpcProviderUrl);
let signerDeployer = new ethers.Wallet(privateKeyDeployer, jsonRpcProvider);

deployment(signerDeployer)
  .then(contracts => (
    Object.keys(contracts).reduce((acc, identifier) => (
      Object.assign(acc, {[identifier]: contracts[identifier].address})
    ), {} as Record<string, string>)
  ))
  .then(console.log, console.error);