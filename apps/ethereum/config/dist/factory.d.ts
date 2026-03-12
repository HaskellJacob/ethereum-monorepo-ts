import * as ethers from 'ethers';
export declare namespace Factory {
    namespace ERC1155 {
        let RaribleUserToken: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
    namespace ZeroExToken {
        let InitialMigration: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let OwnableFeature: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let SimpleFunctionRegistryFeature: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let AccessControlFeature: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let ERC20AccessControlFeature: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let IZeroEx: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let ZeroEx: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
    namespace ERC721 {
        let SimpleERC721: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
    namespace WhitelistableMinimal {
        let ERC20Whitelistable: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
    namespace Bytecode {
        let Proxy: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let ERC20Whitelistable: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let cctToken: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
    namespace ERC1400 {
        let ERC1400: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let ERC1820Registry: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
    namespace PolymathCore {
        let SecurityToken: (signer: ethers.Signer, remappings: Record<string, string>) => ethers.ethers.ContractFactory;
        let SecurityTokenProxy: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let STFactory: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let PolymathRegistry: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let ModuleRegistry: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let FeatureRegistry: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let SecurityTokenRegistry: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let TokenLib: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let GeneralTransferManager: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let GeneralTransferManagerFactory: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let DataStore: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let DataStoreFactory: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let STGetter: (signer: ethers.Signer, remappings: Record<string, string>) => ethers.ethers.ContractFactory;
        let STRGetter: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let PolyOracle: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
    namespace PolymathToken {
        let PolyToken: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
        let PolyDistribution: (signer: ethers.Signer) => ethers.ethers.ContractFactory;
    }
}
