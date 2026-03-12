import {Compile} from '@app/this/lib/compile'
import * as C from '@app/this/lib/common'
import * as fs from 'fs'

interface BaseCompileConfigs {
  [identifier: string]: Compile.Config[];
}
let compileConfigs = C.extend<BaseCompileConfigs>()({
  'ERC1155': C.newTuple(
    {
      exeSolc: C.newString('solc-0.5.17'),
      blobpaths: C.newTuple(
        C.newString('erc1155/contracts/RaribleUserToken.sol'),
      ),
      folderpathRoot: C.newString('solidity/'),
      remappings: C.newTuple(
        //{prefix: '@openzeppelin', target: 'openzeppelin-4.2.0/contracts/'}
      ),
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    }
  ),
  'ZeroExToken': C.newTuple(
    {
      exeSolc: C.newString('solc-0.8.3'),
      blobpaths: C.newTuple(
        C.newString('zeroex-token/contracts/ZeroEx_.sol'),
        //'zeroex-token/contracts/ZeroEx_Mono.sol',
        C.newString('zeroex-token/contracts/IZeroEx.sol'),
        C.newString('zeroex-token/contracts/migration/Migration.sol'),
        C.newString('zeroex-token/contracts/migration/InitialMigration.sol'),
      ),
      folderpathRoot: 'solidity/',
      remappings: [
        {prefix: '@openzeppelin', target: 'openzeppelin-4.2.0/contracts/'}
      ],
      optimizeRuns: 200,
      folderpathAbi: 'tmp/abi',
      folderpathBin: 'tmp/bin',
    }
  ),
  'ERC721': C.newTuple(
    {
      exeSolc: C.newString('solc-0.8.3'),
      blobpaths: C.newTuple(
        C.newString('erc721/contracts/SimpleERC721.sol'),
      ),
      folderpathRoot: C.newString('solidity/'),
      remappings: C.newTuple(
        {prefix: C.newString('@openzeppelin'), target: C.newString('openzeppelin-4.2.0/contracts/')}
      ),
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    },
    {
      exeSolc: C.newString('solc-0.8.3'),
      blobpaths: C.newTuple(
        C.newString('erc721/contracts/SimpleERC721_Mono.sol'),
      ),
      folderpathRoot: C.newString('solidity/'),
      remappings: C.newTuple(),
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    },
  ),
  'Openzeppelin': C.newTuple(
    {
      exeSolc: C.newString('solc-0.8.3'),
      blobpaths: C.newTuple(
        C.newString('openzeppelin-4.2.0/contracts/token/ERC20/extensions/IERC20Metadata.sol'),
      ),
      folderpathRoot: C.newString('solidity/'),
      remappings: C.newTuple(
        {prefix: C.newString('@openzeppelin'), target: C.newString('openzeppelin-4.2.0/contracts/')}
      ),
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    },
  ),
  'WhitelistMinimal': C.newTuple(
    {
      exeSolc: C.newString('solc-0.8.3'),
      blobpaths: C.newTuple(
        C.newString('whitelist-minimal/contracts/ERC20Whitelistable.sol'),
      ),
      folderpathRoot: 'solidity/',
      remappings: [
        {prefix: '@whitelist-minimal', target: 'whitelist-minimal/contracts/'}
      ],
      optimizeRuns: 200,
      folderpathAbi: 'tmp/abi',
      folderpathBin: 'tmp/bin',
    }
  ),
  'Bytecode': C.newTuple(
    {
      exeSolc: C.newString('solc-0.8.19'),
      blobpaths: C.newTuple(
        C.newString('bytecode/contracts/Bytecode.sol'),
        C.newString('bytecode/contracts/Proxy.sol'),
        //C.newString('whitelist-minimal/contracts/ERC20Whitelistable.sol'),
      ),
      folderpathRoot: 'solidity/',
      remappings: [
      ],
      optimizeRuns: 200,
      folderpathAbi: 'tmp/abi',
      folderpathBin: 'tmp/bin',
    }
  ),
  'CCT': C.newTuple(
    {
      exeSolc: C.newString('solc-0.4.24'),
      blobpaths: C.newTuple(
        C.newString('0/ERC20Proxy.sol'),
      ),
      folderpathRoot: C.newString('solidity/cct-sto-erc20/contracts/ERC20Proxy/'),
      remappings: [
        {prefix: C.newString('Proxy.sol'), target: C.newString(`Proxy.sol`)},
        ...fs.readdirSync('solidity/cct-sto-erc20/contracts/ERC20Proxy/0').map(_ => ({prefix: C.newString(_), target: C.newString(`0/${_}`)})),
      ],
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    },
  ),
  'ERC1400': C.newTuple(
    {
      exeSolc: C.newString('solc-0.8.3'),
      blobpaths: C.newTuple(
        C.newString('universal-token/contracts/ERC1400.sol'),
        C.newString('universal-token/contracts/ERC1820Registry.sol'),
      ),
      folderpathRoot: C.newString('solidity/'),
      remappings: C.newTuple(
        {prefix: C.newString('@openzeppelin'), target: C.newString('openzeppelin-4.2.0/')}
      ),
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    },
  ),
  'Polymath': C.newTuple(
    {
      exeSolc: C.newString('solc-0.5.8'),
      blobpaths: C.newTuple(
        C.newString('polymath-core/contracts/tokens/SecurityToken.sol'),// optimizeRuns = 1
        C.newString('polymath-core/contracts/tokens/SecurityTokenProxy.sol'),
        C.newString('polymath-core/contracts/tokens/STGetter.sol'),
        C.newString('polymath-core/contracts/tokens/STFactory.sol'),
        C.newString('polymath-core/contracts/PolymathRegistry.sol'),
        C.newString('polymath-core/contracts/FeatureRegistry.sol'),
        C.newString('polymath-core/contracts/ModuleRegistry.sol'),
        C.newString('polymath-core/contracts/SecurityTokenRegistry.sol'),
        C.newString('polymath-core/contracts/STRGetter.sol'),
        C.newString('polymath-core/contracts/libraries/TokenLib.sol'),
        C.newString('polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManager.sol'),
        C.newString('polymath-core/contracts/modules/TransferManager/GTM/GeneralTransferManagerFactory.sol'),
        C.newString('polymath-core/contracts/datastore/DataStore.sol'),
        C.newString('polymath-core/contracts/datastore/DataStoreFactory.sol'),
        C.newString('polymath-core/contracts/oracles/PolyOracle.sol'),
      ),
      folderpathRoot: C.newString('solidity/'),
      remappings: C.newTuple(
        {prefix: C.newString('openzeppelin-solidity'), target: C.newString('openzeppelin-2.4.0/')}
      ),
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    },
  ),
  'PolymathToken': C.newTuple(
    {
      exeSolc: C.newString('solc-0.4.24'),
      blobpaths: C.newTuple(
        C.newString('polymath-token/contracts/PolyToken.sol'),
        C.newString('polymath-token/contracts/PolyDistribution.sol'),
      ),
      folderpathRoot: C.newString('solidity/'),
      remappings: C.newTuple(
        {prefix: C.newString('openzeppelin-solidity'), target: C.newString('openzeppelin-2.5.1/')}
      ),
      optimizeRuns: C.newNumber(200),
      folderpathAbi: C.newString('tmp/abi'),
      folderpathBin: C.newString('tmp/bin'),
    },
  ),
});
type CompileConfigs = typeof compileConfigs;

let compileConfig = C.extend<Compile.Config>()(
  compileConfigs['Polymath'][0]
);

export {
  compileConfigs, CompileConfigs, BaseCompileConfigs,
  compileConfig,
}