"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.compileConfig = exports.compileConfigs = void 0;
var C = require("@app/this/lib/common");
var fs = require("fs");
var compileConfigs = C.extend()({
    'ERC1155': C.newTuple({
        exeSolc: C.newString('solc-0.5.17'),
        blobpaths: C.newTuple(C.newString('erc1155/contracts/RaribleUserToken.sol')),
        folderpathRoot: C.newString('solidity/'),
        remappings: C.newTuple(
        //{prefix: '@openzeppelin', target: 'openzeppelin-4.2.0/contracts/'}
        ),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }),
    'ZeroExToken': C.newTuple({
        exeSolc: C.newString('solc-0.8.3'),
        blobpaths: C.newTuple(C.newString('zeroex-token/contracts/ZeroEx_.sol'), 
        //'zeroex-token/contracts/ZeroEx_Mono.sol',
        C.newString('zeroex-token/contracts/IZeroEx.sol'), C.newString('zeroex-token/contracts/migration/Migration.sol'), C.newString('zeroex-token/contracts/migration/InitialMigration.sol')),
        folderpathRoot: 'solidity/',
        remappings: [
            { prefix: '@openzeppelin', target: 'openzeppelin-4.2.0/contracts/' }
        ],
        optimizeRuns: 200,
        folderpathAbi: 'tmp/abi',
        folderpathBin: 'tmp/bin',
    }),
    'ERC721': C.newTuple({
        exeSolc: C.newString('solc-0.8.3'),
        blobpaths: C.newTuple(C.newString('erc721/contracts/SimpleERC721.sol')),
        folderpathRoot: C.newString('solidity/'),
        remappings: C.newTuple({ prefix: C.newString('@openzeppelin'), target: C.newString('openzeppelin-4.2.0/contracts/') }),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }, {
        exeSolc: C.newString('solc-0.8.3'),
        blobpaths: C.newTuple(C.newString('erc721/contracts/SimpleERC721_Mono.sol')),
        folderpathRoot: C.newString('solidity/'),
        remappings: C.newTuple(),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }),
    'Openzeppelin': C.newTuple({
        exeSolc: C.newString('solc-0.8.3'),
        blobpaths: C.newTuple(C.newString('openzeppelin-4.2.0/contracts/token/ERC20/extensions/IERC20Metadata.sol')),
        folderpathRoot: C.newString('solidity/'),
        remappings: C.newTuple({ prefix: C.newString('@openzeppelin'), target: C.newString('openzeppelin-4.2.0/contracts/') }),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }),
    'WhitelistMinimal': C.newTuple({
        exeSolc: C.newString('solc-0.8.3'),
        blobpaths: C.newTuple(C.newString('whitelist-minimal/contracts/ERC20Whitelistable.sol')),
        folderpathRoot: 'solidity/',
        remappings: [
            { prefix: '@whitelist-minimal', target: 'whitelist-minimal/contracts/' }
        ],
        optimizeRuns: 200,
        folderpathAbi: 'tmp/abi',
        folderpathBin: 'tmp/bin',
    }),
    'Bytecode': C.newTuple({
        exeSolc: C.newString('solc-0.8.19'),
        blobpaths: C.newTuple(C.newString('bytecode/contracts/Bytecode.sol'), C.newString('bytecode/contracts/Proxy.sol')),
        folderpathRoot: 'solidity/',
        remappings: [],
        optimizeRuns: 200,
        folderpathAbi: 'tmp/abi',
        folderpathBin: 'tmp/bin',
    }),
    'CCT': C.newTuple({
        exeSolc: C.newString('solc-0.4.24'),
        blobpaths: C.newTuple(C.newString('0/ERC20Proxy.sol')),
        folderpathRoot: C.newString('solidity/cct-sto-erc20/contracts/ERC20Proxy/'),
        remappings: __spreadArray([
            { prefix: C.newString('Proxy.sol'), target: C.newString("Proxy.sol") }
        ], fs.readdirSync('solidity/cct-sto-erc20/contracts/ERC20Proxy/0').map(function (_) { return ({ prefix: C.newString(_), target: C.newString("0/".concat(_)) }); }), true),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }),
    'ERC1400': C.newTuple({
        exeSolc: C.newString('solc-0.8.3'),
        blobpaths: C.newTuple(C.newString('universal-token/contracts/ERC1400.sol'), C.newString('universal-token/contracts/ERC1820Registry.sol')),
        folderpathRoot: C.newString('solidity/'),
        remappings: C.newTuple({ prefix: C.newString('@openzeppelin'), target: C.newString('openzeppelin-4.2.0/') }),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }),
    'Polymath': C.newTuple({
        exeSolc: C.newString('solc-0.5.8'),
        blobpaths: C.newTuple(C.newString('polymath-core/contracts/tokens/SecurityToken.sol'), // optimizeRuns = 1
        C.newString('polymath-core/contracts/tokens/SecurityTokenProxy.sol'), C.newString('polymath-core/contracts/tokens/STGetter.sol'), C.newString('polymath-core/contracts/tokens/STFactory.sol'), C.newString('polymath-core/contracts/PolymathRegistry.sol'), C.newString('polymath-core/contracts/FeatureRegistry.sol'), C.newString('polymath-core/contracts/ModuleRegistry.sol'), C.newString('polymath-core/contracts/SecurityTokenRegistry.sol'), C.newString('polymath-core/contracts/STRGetter.sol'), C.newString('polymath-core/contracts/libraries/TokenLib.sol'), C.newString('polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManager.sol'), C.newString('polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManagerFactory.sol'), C.newString('polymath-core/contracts/datastore/DataStore.sol'), C.newString('polymath-core/contracts/datastore/DataStoreFactory.sol'), C.newString('polymath-core/contracts/oracles/PolyOracle.sol')),
        folderpathRoot: C.newString('solidity/'),
        remappings: C.newTuple({ prefix: C.newString('openzeppelin-solidity'), target: C.newString('openzeppelin-2.4.0/') }),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }),
    'PolymathToken': C.newTuple({
        exeSolc: C.newString('solc-0.4.24'),
        blobpaths: C.newTuple(C.newString('polymath-token/contracts/PolyToken.sol'), C.newString('polymath-token/contracts/PolyDistribution.sol')),
        folderpathRoot: C.newString('solidity/'),
        remappings: C.newTuple({ prefix: C.newString('openzeppelin-solidity'), target: C.newString('openzeppelin-2.5.1/') }),
        optimizeRuns: C.newNumber(200),
        folderpathAbi: C.newString('tmp/abi'),
        folderpathBin: C.newString('tmp/bin'),
    }),
});
exports.compileConfigs = compileConfigs;
var compileConfig = C.extend()(compileConfigs['Polymath'][0]);
exports.compileConfig = compileConfig;
