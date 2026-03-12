import * as ethers from 'ethers'
import * as config from '@local/config/common'
import {ERC1400} from '@solidity/universal-token/ERC1400'
import {ERC1400Abi} from '@solidity/universal-token/abi/ERC1400Abi'

let zeroEx = (signer: ethers.Wallet) => new ethers.Contract('0xCB2Bd120f41AA0D239F4648Fb2615263FA081A27', ERC1400Abi(), signer) as ERC1400;
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);
let signer = new ethers.Wallet(config.privateKeyDeployer, jsonRpcProvider);

let runMethod = () => (
  methods['issue']()
)
let methods = {
  issue: () => {
    zeroEx(signer).issue('0x7f9946b65bbe5a905494EcA487920BC2c9f72F38', 123, '0x02')
      .then(console.log, console.error);
  },
  balanceOf: () => {
    zeroEx(signer).balanceOf(signer.address)
      .then(_ => _.toString())
      .then(console.log, console.error);
  },
};
runMethod();