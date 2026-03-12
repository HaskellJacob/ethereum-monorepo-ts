import {deploy} from '@app/this/lib/deploy'
import {Factory} from './factory'
import * as C from '@app/this/lib/common'
import * as ethers from 'ethers'
import {InitialMigration} from '@solidity/zeroex-token/InitialMigration'
import {PolymathRegistryAbi} from '@solidity/polymath-core/abi/PolymathRegistry'
import {PolymathRegistry} from '@solidity/polymath-core/PolymathRegistry'
import {SecurityTokenRegistryAbi} from '@solidity/polymath-core/abi/SecurityTokenRegistry'
import {SecurityTokenRegistry} from '@solidity/polymath-core/SecurityTokenRegistry'

interface BaseDeployments {
  [identifier: string]: ((signer: ethers.Wallet) => Promise<Record<string, ethers.Contract>>)[];
}
let deployments = C.extend<BaseDeployments>()({
  ERC1155: C.newTuple(
    (signer) => {
      let gasPrice = `0x${Number(`${1e9}`).toString(16)}`;
      let name = 'CryptosxNFT';
      let symbol = 'CRYP';
      let contractURI = 'contractURI';
      let tokenURIPrefix = 'ipfs://';
      let txSigner = '0x4Ba3823828Dd28a1CB7b6231C4b39e74100F1603';
      return (
        deploy({
          msDelay: 1e3,
        })({
          RaribleUserToken: () => Factory.ERC1155.RaribleUserToken(signer).deploy(name, symbol, contractURI, tokenURIPrefix, txSigner, {gasPrice})
        })
          .then(deploy => (
            deploy({})
          ))
      );
    }
  ),
  'ZeroExToken': C.newTuple(
    signer => {
      let gasPrice = 5e9;
      let owner = signer.address;
      let initializeCaller = owner;
      let name = 'Millennium Sapphire';
      let symbol = 'MSTO';
      let decimals = 18;
      let initialSupply = ethers.BigNumber.from(`${15e7}`).mul(ethers.BigNumber.from(10).pow(18));
      return (
        deploy({
          msDelay: 1e3,
        })({
          InitialMigration: () => Factory.ZeroExToken.InitialMigration(signer).deploy(initializeCaller, {gasPrice}),
          OwnableFeature: () => Factory.ZeroExToken.OwnableFeature(signer).deploy({gasPrice}),
          SimpleFunctionRegistryFeature: () => Factory.ZeroExToken.SimpleFunctionRegistryFeature(signer).deploy({gasPrice}),
          AccessControlFeature: () => Factory.ZeroExToken.AccessControlFeature(signer).deploy({gasPrice}),
          ERC20AccessControlFeature: () => Factory.ZeroExToken.ERC20AccessControlFeature(signer).deploy({gasPrice}),
        })
          .then(deploy => (
            deploy({
              ZeroEx: ({InitialMigration}) => Factory.ZeroExToken.ZeroEx(signer).deploy(InitialMigration.address, {gasPrice}),
            })
          ))
          .then(deploy => (
            deploy({
              'InitialMigration::Bootstrap': contracts => (
                (contracts.InitialMigration as InitialMigration).initializeZeroEx(
                  owner, name, symbol, decimals, initialSupply, contracts.ZeroEx.address, 
                  {
                    registry: contracts.SimpleFunctionRegistryFeature.address,
                    ownable: contracts.OwnableFeature.address,
                    accessControl: contracts.AccessControlFeature.address,
                    erc20AccessControl: contracts.ERC20AccessControlFeature.address,
                  }, 
                  {gasLimit: 3e6, gasPrice}
                )
                  .then(console.log, console.log)
                  .then(() => contracts.InitialMigration)
              ),
            })
          ))
          .then(deploy => deploy({}))
      );
    }
  ),
  ERC721: C.newTuple(
    (signer) => {
      let gasPrice = `0x${Number(`${1e7}`).toString(16)}`;
      let name = 'MSTO NFT';
      let symbol = 'MSTO';
      let baseTokenURI = 'ipfs://';
      return (
        deploy({
          msDelay: 1e3,
        })({
          SimpleERC721: () => Factory.ERC721.SimpleERC721(signer).deploy(name, symbol, baseTokenURI, {gasPrice})
        })
          .then(deploy => (
            deploy({})
          ))
      );
    }
  ),
  WhitelistMinimal: C.newTuple(
    (signer) => {
      let gasPrice = `0x${Number(`${1e9}`).toString(16)}`;
      let name = 'Cyber Credit Token';
      let symbol = 'CCT';
      let decimals = 0;
      let cap = 10000;
      let jsonKVP = '{}';
      let operator = '0x335e85277255d14f8742af46ef0955dec5071d36';
      return (
        deploy({
          msDelay: 1e3,
        })({
          ERC20Whitelistable: () => Factory.WhitelistableMinimal.ERC20Whitelistable(signer).deploy(name, symbol, decimals, cap, jsonKVP, operator, {gasPrice})
        })
          .then(deploy => (
            deploy({})
          ))
      );
    }
  ),
  Bytecode: C.newTuple(
    (signer) => {
      let gasPrice = `0x${Number(`${14e9}`).toString(16)}`;
      let name = 'Tai Shan Digital';
      let symbol = 'TS1';
      let decimals = 0;
      let cap = 13000000;
      let jsonKVP = '{}';
      let operator = '0x49dB499249d51f16036A9C1A51826a83E8937641';
      return (
        deploy({
          msDelay: 1e3,
        })({
          cctToken: () => Factory.Bytecode.cctToken(signer).deploy(name, symbol, decimals, cap, {gasPrice}),
          //Proxy: () => Factory.Bytecode.Proxy(signer).deploy({gasPrice}),
          //ERC20Whitelistable: () => Factory.Bytecode.ERC20Whitelistable(signer).deploy(name, symbol, decimals, cap, jsonKVP, operator, {gasPrice})
        })
          .then(deploy => (
            deploy({})
          ))
      );
    },
  ),
  ERC1400: C.newTuple(
    (signer) => {
      let gasPrice = `0x${Number(`${14e9}`).toString(16)}`;
      let tokenName = 'Polymath';
      let tokenSymbol = 'POLY';
      let tokenGranularity = 2;
      let initialControllers = [
        '0x7f9946b65bbe5a905494EcA487920BC2c9f72F38'
      ];
      let defaultPartitions = [
        '0xee102698ebe2592318178060eb742e5aa6aebf0a015d5199954b6525a4ccfbbe'
      ];
      return (
        deploy({
          msDelay: 1e3,
        })({
          ERC1820Registry: () => Factory.ERC1400.ERC1820Registry(signer).deploy({gasPrice}),
          
        })
          .then(deploy => (
            deploy({
              ERC1400: ({ERC1820Registry}) => Factory.ERC1400.ERC1400(signer).deploy(tokenName, tokenSymbol, tokenGranularity, initialControllers, defaultPartitions, ERC1820Registry.address, {gasPrice}),
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    },
  ),
  PolymathCore: C.newTuple(
    (signer) => {
      let gasPrice = `0x${Number(`${14e9}`).toString(16)}`;
      let name = 'Polymath';
      let symbol = 'POLY';
      let decimals = 18;
      let granularity = 1;
      let tokenDetails = 'a';
      let setupCost = 1;
      let isCostInPoly = false;
      let version = 'abc';
      let stLaunchFee = 0;
      let tickerRegFee = 0;
      let owner = '0xA396629a431dBF0a157729F1d3dF19439a982F4D';
      let initialControllers = [
        '0x7f9946b65bbe5a905494EcA487920BC2c9f72F38'
      ];
      let defaultPartitions = [
        '0xee102698ebe2592318178060eb742e5aa6aebf0a015d5199954b6525a4ccfbbe'
      ];
      return (
        deploy({
          msDelay: 1e3,
        })({
          PolyOracle: () => Factory.PolymathCore.PolyOracle(signer).deploy({gasPrice}),
          STRGetter: () => Factory.PolymathCore.STRGetter(signer).deploy({gasPrice}),
          PolyDistribution: () => Factory.PolymathToken.PolyDistribution(signer).deploy(Date.now(), {gasPrice}),
          TokenLib: () => Factory.PolymathCore.TokenLib(signer).deploy({gasPrice}),
          PolymathRegistry: () => Factory.PolymathCore.PolymathRegistry(signer).deploy({gasPrice}),
          ModuleRegistry: () => Factory.PolymathCore.ModuleRegistry(signer).deploy({gasPrice}),
          FeatureRegistry: () => Factory.PolymathCore.FeatureRegistry(signer).deploy({gasPrice}),
          SecurityTokenRegistry: () => Factory.PolymathCore.SecurityTokenRegistry(signer).deploy({gasPrice}),
        })
          .then(deploy => (
            deploy({
              STGetter: 
                ({TokenLib}) => 
                Factory.PolymathCore.STGetter(signer, {
                  '__$8735903982d75af13b73cb250b5ff90a63$__': TokenLib.address.replace('0x', ''),
                }).deploy({gasPrice}),
              SecurityToken: 
                ({TokenLib}) => 
                Factory.PolymathCore.SecurityToken(signer, {
                  '__$8735903982d75af13b73cb250b5ff90a63$__': TokenLib.address.replace('0x', ''),
                }).deploy({gasPrice}),
              PolyToken: ({PolyDistribution}) => Factory.PolymathToken.PolyToken(signer).deploy(PolyDistribution.address, {gasPrice}),
              SecurityTokenProxy: 
                ({PolymathRegistry}) => 
                Factory.PolymathCore.SecurityTokenProxy(signer).deploy(name, symbol, decimals, granularity, tokenDetails, PolymathRegistry.address, {gasPrice}),
            })
          ))
          .then(deploy => (
            deploy({
              DataStore: 
                () => 
                Factory.PolymathCore.DataStore(signer).deploy({gasPrice}),
              GeneralTransferManager: 
                ({SecurityTokenProxy, PolyToken}) => 
                Factory.PolymathCore.GeneralTransferManager(signer).deploy(SecurityTokenProxy.address, PolyToken.address, {gasPrice}),
              _0: ({PolymathRegistry, ModuleRegistry, FeatureRegistry, SecurityTokenRegistry, PolyToken, PolyOracle, STRGetter}) => (
                Promise.resolve()
                  .then(() => {
                    let contractPolymathRegistry = new ethers.Contract(PolymathRegistry.address, PolymathRegistryAbi(), signer) as PolymathRegistry;
                    let contractSecurityTokenRegistry = new ethers.Contract(SecurityTokenRegistry.address, SecurityTokenRegistryAbi(), signer) as SecurityTokenRegistry;
                    return 0 ||
                    Promise.resolve()
                      .then(() => (
                        contractPolymathRegistry.changeAddress('ModuleRegistry', ModuleRegistry.address)
                          .then(console.log)
                      ))
                      .then(() => (
                        contractPolymathRegistry.changeAddress('FeatureRegistry', FeatureRegistry.address)
                          .then(console.log)
                      ))
                      .then(() => (
                        contractPolymathRegistry.changeAddress('SecurityTokenRegistry', SecurityTokenRegistry.address)
                          .then(console.log)
                      ))
                      .then(() => (
                        contractPolymathRegistry.changeAddress('PolyToken', PolyToken.address)
                          .then(console.log)
                      ))
                      .then(() => (
                        contractPolymathRegistry.changeAddress('StablePolyUsdOracle', PolyOracle.address)
                          .then(console.log)
                      ))
                      .then(() => (
                        contractSecurityTokenRegistry.initialize(
                          PolymathRegistry.address,
                          stLaunchFee,
                          tickerRegFee,
                          owner,
                          STRGetter.address
                        )
                          .then(console.log)
                      ))
                  })
                  .then(() => new ethers.Contract(PolymathRegistry.address, '[]', signer))
              ),
            })
          ))
          .then(deploy => (
            deploy({
              DataStoreFactory: 
                ({DataStore}) => 
                Factory.PolymathCore.DataStoreFactory(signer).deploy(DataStore.address, {gasPrice}),
              GeneralTransferManagerFactory:
                ({GeneralTransferManager, PolymathRegistry}) =>
                Factory.PolymathCore.GeneralTransferManagerFactory(signer).deploy(setupCost, GeneralTransferManager.address, PolymathRegistry.address, isCostInPoly, {gasPrice}),
            })
          ))
          .then(deploy => (
            deploy({
              STFactory:
                ({PolymathRegistry, GeneralTransferManagerFactory, DataStoreFactory, SecurityToken, STGetter}) => 
                Factory.PolymathCore.STFactory(signer).deploy(PolymathRegistry.address, GeneralTransferManagerFactory.address, DataStoreFactory.address, version, SecurityToken.address, `0xc4d66de8000000000000000000000000${STGetter.address.replace('0x', '')}`, {gasPrice}),
            })
          ))
          .then(deploy => (
            deploy({})
          ))
      );
    },
  ),
});
type Deployments = typeof deployments;

let deployment = (
  deployments['PolymathCore'][0]
);

export {
  deployment, deployments,
  Deployments, BaseDeployments,
}