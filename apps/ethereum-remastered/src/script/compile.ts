import {Compiler} from '@jacob-haskell-curry/ethereum/Compiler'
import {T, $} from '@jacob-haskell-curry/core'

let extend: <T>() => <U extends T>(_: U) => U;
extend = () => _ => _;

let compilerConfigs = extend<{[id: T.String]: Compiler.Config}>()({
  depositKey: {
    exeSolc: 'solc-0.8.3',
    blobpaths: [
      'deposit-key/contracts/Controller.sol'
    ],
    folderpathRoot: 'solidity/',
    remappings: [
      {prefix: '@openzeppelin', target: 'openzeppelin-4.2.0/contracts/'}
    ],
    optimizeRuns: 200,
    folderpathAbi: 'tmp/abi',
    folderpathBin: 'tmp/bin',
  },
  erc20: {
    exeSolc: 'solc-0.8.3',
    blobpaths: [
      'erc20/contracts/IPGS.sol'
    ],
    folderpathRoot: 'solidity/',
    remappings: [],
    optimizeRuns: 200,
    folderpathAbi: 'tmp/abi',
    folderpathBin: 'tmp/bin',
  },
  erc20Apad: {
    exeSolc: 'solc-0.5.8',
    blobpaths: [
      'erc20-apad/contracts/KSGEMS.sol'
    ],
    folderpathRoot: 'solidity/',
    remappings: [],
    optimizeRuns: 200,
    folderpathAbi: 'tmp/abi',
    folderpathBin: 'tmp/bin',
  },
  digau: {
    exeSolc: 'solc-0.4.24',
    blobpaths: [
      'digau/contracts/AdminUpgradeabilityProxy.sol',
      'digau/contracts/DIGauImplementationV2.sol',
    ],
    folderpathRoot: 'solidity/',
    remappings: [],
    optimizeRuns: 200,
    folderpathAbi: 'tmp/abi',
    folderpathBin: 'tmp/bin',
  },
  StoboxUtility: {
    exeSolc: 'solc-0.8.3',
    blobpaths: [
      'STBU/contracts/STBU.sol',
      'STBU/contracts/GreenXPlatformToken.sol',
    ],
    folderpathRoot: 'solidity/',
    remappings: [],
    optimizeRuns: 200,
    folderpathAbi: 'tmp/abi',
    folderpathBin: 'tmp/bin',
  },
});
let compilerConfig = compilerConfigs['erc20Apad'];

let compiler = new Compiler;

compiler.compile(compilerConfig)
  .then(console.log, console.log);