import * as ethers from 'ethers'
import * as config from '@local/config/common'
import {IZeroEx} from '@solidity/zeroex-token/IZeroEx'
import {IZeroExAbi} from '@solidity/zeroex-token/abi/IZeroExAbi'

let zeroEx = (signer: ethers.Wallet) => new ethers.Contract(config.ZeroExToken.addressZeroEx, IZeroExAbi(), signer) as IZeroEx;
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);
let signer = new ethers.Wallet(config.privateKeyDeployer, jsonRpcProvider);

let runMethod = () => (
  methods['transfer']()
)
let methods = {
  WHITELISTED_ROLE: () => {
    zeroEx(signer).WHITELISTED_ROLE()
      .then(console.log, console.error);
  },
  balanceOf: () => {
    zeroEx(signer).balanceOf(signer.address)
      .then(_ => _.toString())
      .then(console.log, console.error);
  },
  transfer: () => {
    let addressTo = '0x460bdc626ddf20A8B6243D95c1132478b4E77837';
    zeroEx(signer).decimals()
      .then(decimals => ethers.BigNumber.from(10).pow(decimals))
      .then(base => (
        zeroEx(signer).transfer(addressTo, base.mul(123))
      ))
      .then(console.log, console.error);
  },
  grantRole: () => {
    let getRole = () => zeroEx(signer).WHITELISTED_ROLE();
    let addressTarget = '0x460bdc626ddf20A8B6243D95c1132478b4E77837';
    getRole()
      .then(role => (
        zeroEx(signer).grantRole(role, addressTarget)
      ))
      .then(console.log, console.error);
  },
};
runMethod();