import * as ethers from 'ethers';
interface BaseDeployments {
    [identifier: string]: ((signer: ethers.Wallet) => Promise<Record<string, ethers.Contract>>)[];
}
declare let deployments: {
    ERC1155: [(signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"RaribleUserToken", ethers.ethers.Contract>>];
    ZeroExToken: [(signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"InitialMigration" | "OwnableFeature" | "SimpleFunctionRegistryFeature" | "AccessControlFeature" | "ERC20AccessControlFeature" | "ZeroEx" | "InitialMigration::Bootstrap", ethers.ethers.Contract>>];
    ERC721: [(signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"SimpleERC721", ethers.ethers.Contract>>];
    WhitelistMinimal: [(signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"ERC20Whitelistable", ethers.ethers.Contract>>];
    Bytecode: [(signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"cctToken", ethers.ethers.Contract>>];
    ERC1400: [(signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"ERC1400" | "ERC1820Registry", ethers.ethers.Contract>>];
    PolymathCore: [(signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"PolyOracle" | "STRGetter" | "PolyDistribution" | "TokenLib" | "PolymathRegistry" | "ModuleRegistry" | "FeatureRegistry" | "SecurityTokenRegistry" | "STGetter" | "SecurityToken" | "PolyToken" | "SecurityTokenProxy" | "DataStore" | "GeneralTransferManager" | "_0" | "DataStoreFactory" | "GeneralTransferManagerFactory" | "STFactory", ethers.ethers.Contract>>];
};
type Deployments = typeof deployments;
declare let deployment: (signer: ethers.ethers.Wallet) => Promise<Record<string, ethers.ethers.Contract> | Record<"PolyOracle" | "STRGetter" | "PolyDistribution" | "TokenLib" | "PolymathRegistry" | "ModuleRegistry" | "FeatureRegistry" | "SecurityTokenRegistry" | "STGetter" | "SecurityToken" | "PolyToken" | "SecurityTokenProxy" | "DataStore" | "GeneralTransferManager" | "_0" | "DataStoreFactory" | "GeneralTransferManagerFactory" | "STFactory", ethers.ethers.Contract>>;
export { deployment, deployments, Deployments, BaseDeployments, };
