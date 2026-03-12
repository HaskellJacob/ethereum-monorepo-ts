import { Compile } from '@app/this/lib/compile';
interface BaseCompileConfigs {
    [identifier: string]: Compile.Config[];
}
declare let compileConfigs: {
    ERC1155: [{
        exeSolc: "solc-0.5.17";
        blobpaths: ["erc1155/contracts/RaribleUserToken.sol"];
        folderpathRoot: "solidity/";
        remappings: [];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }];
    ZeroExToken: [{
        exeSolc: "solc-0.8.3";
        blobpaths: ["zeroex-token/contracts/ZeroEx_.sol", "zeroex-token/contracts/IZeroEx.sol", "zeroex-token/contracts/migration/Migration.sol", "zeroex-token/contracts/migration/InitialMigration.sol"];
        folderpathRoot: string;
        remappings: {
            prefix: string;
            target: string;
        }[];
        optimizeRuns: number;
        folderpathAbi: string;
        folderpathBin: string;
    }];
    ERC721: [{
        exeSolc: "solc-0.8.3";
        blobpaths: ["erc721/contracts/SimpleERC721.sol"];
        folderpathRoot: "solidity/";
        remappings: [{
            prefix: "@openzeppelin";
            target: "openzeppelin-4.2.0/contracts/";
        }];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }, {
        exeSolc: "solc-0.8.3";
        blobpaths: ["erc721/contracts/SimpleERC721_Mono.sol"];
        folderpathRoot: "solidity/";
        remappings: [];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }];
    Openzeppelin: [{
        exeSolc: "solc-0.8.3";
        blobpaths: ["openzeppelin-4.2.0/contracts/token/ERC20/extensions/IERC20Metadata.sol"];
        folderpathRoot: "solidity/";
        remappings: [{
            prefix: "@openzeppelin";
            target: "openzeppelin-4.2.0/contracts/";
        }];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }];
    WhitelistMinimal: [{
        exeSolc: "solc-0.8.3";
        blobpaths: ["whitelist-minimal/contracts/ERC20Whitelistable.sol"];
        folderpathRoot: string;
        remappings: {
            prefix: string;
            target: string;
        }[];
        optimizeRuns: number;
        folderpathAbi: string;
        folderpathBin: string;
    }];
    Bytecode: [{
        exeSolc: "solc-0.8.19";
        blobpaths: ["bytecode/contracts/Bytecode.sol", "bytecode/contracts/Proxy.sol"];
        folderpathRoot: string;
        remappings: never[];
        optimizeRuns: number;
        folderpathAbi: string;
        folderpathBin: string;
    }];
    CCT: [{
        exeSolc: "solc-0.4.24";
        blobpaths: ["0/ERC20Proxy.sol"];
        folderpathRoot: "solidity/cct-sto-erc20/contracts/ERC20Proxy/";
        remappings: ({
            prefix: string;
            target: `0/${string}`;
        } | {
            prefix: "Proxy.sol";
            target: "Proxy.sol";
        })[];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }];
    ERC1400: [{
        exeSolc: "solc-0.8.3";
        blobpaths: ["universal-token/contracts/ERC1400.sol", "universal-token/contracts/ERC1820Registry.sol"];
        folderpathRoot: "solidity/";
        remappings: [{
            prefix: "@openzeppelin";
            target: "openzeppelin-4.2.0/";
        }];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }];
    Polymath: [{
        exeSolc: "solc-0.5.8";
        blobpaths: ["polymath-core/contracts/tokens/SecurityToken.sol", "polymath-core/contracts/tokens/SecurityTokenProxy.sol", "polymath-core/contracts/tokens/STGetter.sol", "polymath-core/contracts/tokens/STFactory.sol", "polymath-core/contracts/PolymathRegistry.sol", "polymath-core/contracts/FeatureRegistry.sol", "polymath-core/contracts/ModuleRegistry.sol", "polymath-core/contracts/SecurityTokenRegistry.sol", "polymath-core/contracts/STRGetter.sol", "polymath-core/contracts/libraries/TokenLib.sol", "polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManager.sol", "polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManagerFactory.sol", "polymath-core/contracts/datastore/DataStore.sol", "polymath-core/contracts/datastore/DataStoreFactory.sol", "polymath-core/contracts/oracles/PolyOracle.sol"];
        folderpathRoot: "solidity/";
        remappings: [{
            prefix: "openzeppelin-solidity";
            target: "openzeppelin-2.4.0/";
        }];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }];
    PolymathToken: [{
        exeSolc: "solc-0.4.24";
        blobpaths: ["polymath-token/contracts/PolyToken.sol", "polymath-token/contracts/PolyDistribution.sol"];
        folderpathRoot: "solidity/";
        remappings: [{
            prefix: "openzeppelin-solidity";
            target: "openzeppelin-2.5.1/";
        }];
        optimizeRuns: 200;
        folderpathAbi: "tmp/abi";
        folderpathBin: "tmp/bin";
    }];
};
type CompileConfigs = typeof compileConfigs;
declare let compileConfig: {
    exeSolc: "solc-0.5.8";
    blobpaths: ["polymath-core/contracts/tokens/SecurityToken.sol", "polymath-core/contracts/tokens/SecurityTokenProxy.sol", "polymath-core/contracts/tokens/STGetter.sol", "polymath-core/contracts/tokens/STFactory.sol", "polymath-core/contracts/PolymathRegistry.sol", "polymath-core/contracts/FeatureRegistry.sol", "polymath-core/contracts/ModuleRegistry.sol", "polymath-core/contracts/SecurityTokenRegistry.sol", "polymath-core/contracts/STRGetter.sol", "polymath-core/contracts/libraries/TokenLib.sol", "polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManager.sol", "polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManagerFactory.sol", "polymath-core/contracts/datastore/DataStore.sol", "polymath-core/contracts/datastore/DataStoreFactory.sol", "polymath-core/contracts/oracles/PolyOracle.sol"];
    folderpathRoot: "solidity/";
    remappings: [{
        prefix: "openzeppelin-solidity";
        target: "openzeppelin-2.4.0/";
    }];
    optimizeRuns: 200;
    folderpathAbi: "tmp/abi";
    folderpathBin: "tmp/bin";
};
export { compileConfigs, CompileConfigs, BaseCompileConfigs, compileConfig, };
