import * as ethers from 'ethers'
import {RaribleUserTokenAbi} from '@solidity/erc1155/abi/RaribleUserTokenAbi'
import {RaribleUserTokenBin} from '@solidity/erc1155/bin/RaribleUserTokenBin'
import {InitialMigrationAbi} from '@solidity/zeroex-token/abi/InitialMigrationAbi'
import {InitialMigrationBin} from '@solidity/zeroex-token/bin/InitialMigrationBin'
import {OwnableFeatureAbi} from '@solidity/zeroex-token/abi/OwnableFeatureAbi'
import {OwnableFeatureBin} from '@solidity/zeroex-token/bin/OwnableFeatureBin'
import {SimpleFunctionRegistryFeatureAbi} from '@solidity/zeroex-token/abi/SimpleFunctionRegistryFeatureAbi'
import {SimpleFunctionRegistryFeatureBin} from '@solidity/zeroex-token/bin/SimpleFunctionRegistryFeatureBin'
import {AccessControlFeatureAbi} from '@solidity/zeroex-token/abi/AccessControlFeatureAbi'
import {AccessControlFeatureBin} from '@solidity/zeroex-token/bin/AccessControlFeatureBin'
import {ERC20AccessControlFeatureAbi} from '@solidity/zeroex-token/abi/ERC20AccessControlFeatureAbi'
import {ERC20AccessControlFeatureBin} from '@solidity/zeroex-token/bin/ERC20AccessControlFeatureBin'
import {IZeroExAbi} from '@solidity/zeroex-token/abi/IZeroExAbi'
import {IZeroExBin} from '@solidity/zeroex-token/bin/IZeroExBin'
import {ZeroExAbi} from '@solidity/zeroex-token/abi/ZeroExAbi'
import {ZeroExBin} from '@solidity/zeroex-token/bin/ZeroExBin'
import {SimpleERC721Abi} from '@solidity/erc721/abi/SimpleERC721Abi'
import {SimpleERC721Bin} from '@solidity/erc721/bin/SimpleERC721Bin'
import {ERC20WhitelistableAbi} from '@solidity/whitelist-minimal/abi/ERC20WhitelistableAbi'
import {ERC20WhitelistableBin} from '@solidity/whitelist-minimal/bin/ERC20WhitelistableBin'
import {ProxyAbi} from '@solidity/bytecode/abi/Proxy'
import {ProxyBin} from '@solidity/bytecode/bin/Proxy'
import {cctTokenAbi} from '@solidity/bytecode/abi/cctToken'
import {cctTokenBin} from '@solidity/bytecode/bin/cctToken'
import {ERC1400Abi} from '@solidity/universal-token/abi/ERC1400Abi'
import {ERC1400Bin} from '@solidity/universal-token/bin/ERC1400Bin'
import {ERC1820RegistryAbi} from '@solidity/universal-token/abi/ERC1820RegistryAbi'
import {ERC1820RegistryBin} from '@solidity/universal-token/bin/ERC1820RegistryBin'
import {SecurityTokenAbi} from '@solidity/polymath-core/abi/SecurityToken'
import {SecurityTokenBin} from '@solidity/polymath-core/bin/SecurityToken'
import {SecurityTokenProxyAbi} from '@solidity/polymath-core/abi/SecurityTokenProxy'
import {SecurityTokenProxyBin} from '@solidity/polymath-core/bin/SecurityTokenProxy'
import {STFactoryAbi} from '@solidity/polymath-core/abi/STFactory'
import {STFactoryBin} from '@solidity/polymath-core/bin/STFactory'
import {PolymathRegistryAbi} from '@solidity/polymath-core/abi/PolymathRegistry'
import {PolymathRegistryBin} from '@solidity/polymath-core/bin/PolymathRegistry'
import {ModuleRegistryAbi} from '@solidity/polymath-core/abi/ModuleRegistry'
import {ModuleRegistryBin} from '@solidity/polymath-core/bin/ModuleRegistry'
import {FeatureRegistryAbi} from '@solidity/polymath-core/abi/FeatureRegistry'
import {FeatureRegistryBin} from '@solidity/polymath-core/bin/FeatureRegistry'
import {SecurityTokenRegistryAbi} from '@solidity/polymath-core/abi/SecurityTokenRegistry'
import {SecurityTokenRegistryBin} from '@solidity/polymath-core/bin/SecurityTokenRegistry'
import {TokenLibAbi} from '@solidity/polymath-core/abi/TokenLib'
import {TokenLibBin} from '@solidity/polymath-core/bin/TokenLib'
import {GeneralTransferManagerAbi} from '@solidity/polymath-core/abi/GeneralTransferManager'
import {GeneralTransferManagerBin} from '@solidity/polymath-core/bin/GeneralTransferManager'
import {GeneralTransferManagerFactoryAbi} from '@solidity/polymath-core/abi/GeneralTransferManagerFactory'
import {GeneralTransferManagerFactoryBin} from '@solidity/polymath-core/bin/GeneralTransferManagerFactory'
import {DataStoreAbi} from '@solidity/polymath-core/abi/DataStore'
import {DataStoreBin} from '@solidity/polymath-core/bin/DataStore'
import {DataStoreFactoryAbi} from '@solidity/polymath-core/abi/DataStoreFactory'
import {DataStoreFactoryBin} from '@solidity/polymath-core/bin/DataStoreFactory'
import {STGetterAbi} from '@solidity/polymath-core/abi/STGetter'
import {STGetterBin} from '@solidity/polymath-core/bin/STGetter'
import {STRGetterAbi} from '@solidity/polymath-core/abi/STRGetter'
import {STRGetterBin} from '@solidity/polymath-core/bin/STRGetter'
import {PolyOracleAbi} from '@solidity/polymath-core/abi/PolyOracle'
import {PolyOracleBin} from '@solidity/polymath-core/bin/PolyOracle'
import {PolyTokenAbi} from '@solidity/polymath-token/abi/PolyToken'
import {PolyTokenBin} from '@solidity/polymath-token/bin/PolyToken'
import {PolyDistributionAbi} from '@solidity/polymath-token/abi/PolyDistribution'
import {PolyDistributionBin} from '@solidity/polymath-token/bin/PolyDistribution'

export namespace Factory {
  export namespace ERC1155 {
    export let RaribleUserToken = (signer: ethers.Signer) => new ethers.ContractFactory(RaribleUserTokenAbi(), RaribleUserTokenBin(), signer);
  }
  export namespace ZeroExToken {
    export let InitialMigration = (signer: ethers.Signer) => new ethers.ContractFactory(InitialMigrationAbi(), InitialMigrationBin(), signer);
    export let OwnableFeature = (signer: ethers.Signer) => new ethers.ContractFactory(OwnableFeatureAbi(), OwnableFeatureBin(), signer);
    export let SimpleFunctionRegistryFeature = (signer: ethers.Signer) => new ethers.ContractFactory(SimpleFunctionRegistryFeatureAbi(), SimpleFunctionRegistryFeatureBin(), signer);
    export let AccessControlFeature = (signer: ethers.Signer) => new ethers.ContractFactory(AccessControlFeatureAbi(), AccessControlFeatureBin(), signer);
    export let ERC20AccessControlFeature = (signer: ethers.Signer) => new ethers.ContractFactory(ERC20AccessControlFeatureAbi(), ERC20AccessControlFeatureBin(), signer);
    export let IZeroEx = (signer: ethers.Signer) => new ethers.ContractFactory(IZeroExAbi(), IZeroExBin(), signer);
    export let ZeroEx = (signer: ethers.Signer) => new ethers.ContractFactory(ZeroExAbi(), ZeroExBin(), signer);
  }
  export namespace ERC721 {
    export let SimpleERC721 = (signer: ethers.Signer) => new ethers.ContractFactory(SimpleERC721Abi(), SimpleERC721Bin(), signer);
  }
  export namespace WhitelistableMinimal {
    export let ERC20Whitelistable = (signer: ethers.Signer) => new ethers.ContractFactory(ERC20WhitelistableAbi(), ERC20WhitelistableBin(), signer);
  }
  export namespace Bytecode {
    export let Proxy = (signer: ethers.Signer) => new ethers.ContractFactory(ProxyAbi(), ProxyBin(), signer);
    export let ERC20Whitelistable = (signer: ethers.Signer) => new ethers.ContractFactory(ERC20WhitelistableAbi(), ERC20WhitelistableBin(), signer);
    export let cctToken = (signer: ethers.Signer) => new ethers.ContractFactory(cctTokenAbi(), cctTokenBin(), signer);
  }
  export namespace ERC1400 {
    export let ERC1400 = (signer: ethers.Signer) => new ethers.ContractFactory(ERC1400Abi(), ERC1400Bin(), signer);
    export let ERC1820Registry = (signer: ethers.Signer) => new ethers.ContractFactory(ERC1820RegistryAbi(), ERC1820RegistryBin(), signer);
  }
  export namespace PolymathCore {
    export let SecurityToken = (signer: ethers.Signer, remappings: Record<string, string>) => new ethers.ContractFactory(SecurityTokenAbi(), SecurityTokenBin(remappings), signer);
    export let SecurityTokenProxy = (signer: ethers.Signer) => new ethers.ContractFactory(SecurityTokenProxyAbi(), SecurityTokenProxyBin({}), signer);
    export let STFactory = (signer: ethers.Signer) => new ethers.ContractFactory(STFactoryAbi(), STFactoryBin({}), signer);
    export let PolymathRegistry = (signer: ethers.Signer) => new ethers.ContractFactory(PolymathRegistryAbi(), PolymathRegistryBin(), signer);
    export let ModuleRegistry = (signer: ethers.Signer) => new ethers.ContractFactory(ModuleRegistryAbi(), ModuleRegistryBin(), signer);
    export let FeatureRegistry = (signer: ethers.Signer) => new ethers.ContractFactory(FeatureRegistryAbi(), FeatureRegistryBin(), signer);
    export let SecurityTokenRegistry = (signer: ethers.Signer) => new ethers.ContractFactory(SecurityTokenRegistryAbi(), SecurityTokenRegistryBin(), signer);
    export let TokenLib = (signer: ethers.Signer) => new ethers.ContractFactory(TokenLibAbi(), TokenLibBin({}), signer);
    export let GeneralTransferManager = (signer: ethers.Signer) => new ethers.ContractFactory(GeneralTransferManagerAbi(), GeneralTransferManagerBin({}), signer);
    export let GeneralTransferManagerFactory = (signer: ethers.Signer) => new ethers.ContractFactory(GeneralTransferManagerFactoryAbi(), GeneralTransferManagerFactoryBin({}), signer);
    export let DataStore = (signer: ethers.Signer) => new ethers.ContractFactory(DataStoreAbi(), DataStoreBin({}), signer);
    export let DataStoreFactory = (signer: ethers.Signer) => new ethers.ContractFactory(DataStoreFactoryAbi(), DataStoreFactoryBin({}), signer);
    export let STGetter = (signer: ethers.Signer, remappings: Record<string, string>) => new ethers.ContractFactory(STGetterAbi(), STGetterBin(remappings), signer);
    export let STRGetter = (signer: ethers.Signer) => new ethers.ContractFactory(STRGetterAbi(), STRGetterBin({}), signer);
    export let PolyOracle = (signer: ethers.Signer) => new ethers.ContractFactory(PolyOracleAbi(), PolyOracleBin({}), signer);
  }
  export namespace PolymathToken {
    export let PolyToken = (signer: ethers.Signer) => new ethers.ContractFactory(PolyTokenAbi(), PolyTokenBin({}), signer);
    export let PolyDistribution = (signer: ethers.Signer) => new ethers.ContractFactory(PolyDistributionAbi(), PolyDistributionBin({}), signer);
  }
}