import * as ethers from 'ethers'
import * as config from '@local/config/common'
import {STFactory} from '@solidity/polymath-core/STFactory'
import {STFactoryAbi} from '@solidity/polymath-core/abi/STFactory'
import {SecurityToken} from '@solidity/polymath-core/SecurityToken'
import {SecurityTokenAbi} from '@solidity/polymath-core/abi/SecurityToken'
import {PolymathRegistry} from '@solidity/polymath-core/PolymathRegistry'
import {PolymathRegistryAbi} from '@solidity/polymath-core/abi/PolymathRegistry'
import {SecurityTokenRegistry} from '@solidity/polymath-core/SecurityTokenRegistry'
import {SecurityTokenRegistryAbi} from '@solidity/polymath-core/abi/SecurityTokenRegistry'
import {STRGetter} from '@solidity/polymath-core/STRGetter'
import {STRGetterAbi} from '@solidity/polymath-core/abi/STRGetter'

let contractSTFactory = (signer: ethers.Wallet) => new ethers.Contract('0x673Bb32a5b2629892853c91DB97895b4A79E53f5', STFactoryAbi(), signer) as STFactory;
let contractSecurityToken = (signer: ethers.Wallet) => new ethers.Contract('0x0b4082E90A8d400e88Ad2D47D0A4CA3857Ccc325', SecurityTokenAbi(), signer) as SecurityToken;
let contractPolymathRegistry = (signer: ethers.Wallet) => new ethers.Contract('0xBC5b0fCA086A833877D32e7ddb7143A74125A1EE', PolymathRegistryAbi(), signer) as PolymathRegistry;
let contractSecurityTokenRegistry = (signer: ethers.Wallet) => new ethers.Contract('0xa38E52da5b1D7c965C1797fC2c84855fbccbF3CB', [...(STRGetterAbi() as any[]), ...(SecurityTokenRegistryAbi() as any[])], signer) as SecurityTokenRegistry & STRGetter;
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);
let signer = new ethers.Wallet(config.privateKeyDeployer, jsonRpcProvider);

let runMethod = () => (
  methods['generateSecurityToken']()
)
let methods = {
  deployToken: () => {
    let name = 'Polymath';
    let symbol = 'POLY';
    let decimals = 18;
    let tokenDetails = '';
    let issuer = '0x3F0070F81C7D6C795F6c91389Eae78944994E6A1';
    let divisible = true;
    let treasuryWallet = issuer;
    contractSTFactory(signer).deployToken(name, symbol, decimals, tokenDetails, issuer, divisible, treasuryWallet, {gasPrice: `0x${Number(`${1e9}`).toString(16)}`})
      .then(console.log, console.error);
  },
  testDeploy: () => {
    let name = 'Polymath';
    let symbol = 'POLY';
    let decimals = 18;
    let tokenDetails = '';
    let divisible = true;
    contractSTFactory(signer).testDeploy(name, symbol, decimals, tokenDetails, divisible, {gasPrice: `0x${Number(`${1e9}`).toString(16)}`})
      .then(console.log, console.error);
  },
  testToken: () => {
    contractSTFactory(signer).testToken()
      .then(console.log, console.error);
  },
  initialize: () => {
    contractSecurityToken(signer).initialize('0x0b4082E90A8d400e88Ad2D47D0A4CA3857Ccc325')
      .then(console.log, console.error);
  },
  updateFromRegistry: () => {
    contractSecurityToken(signer).updateFromRegistry()
      .then(console.log, console.error);
  },
  owner: () => {
    contractSecurityToken(signer).owner()
      .then(console.log, console.error);
  },
  getTokens: () => {
    contractSecurityTokenRegistry(signer).getTokens()
      .then(console.log, console.error);
  },
  registerNewTicker: () => {
    let owner = '0xA396629a431dBF0a157729F1d3dF19439a982F4D';
    let ticker = 'POLY';
    contractSecurityTokenRegistry(signer).registerNewTicker(owner, ticker)
      .then(console.log, console.error);
  },
  setProtocolFactory: () => {
    let STFactoryAddress = '0x8cf9B4A7107d05BD771ef9D3dC24CF5F00Aff1Df';
    let major = 2;
    let minor = 0;
    let patch = 0;
    contractSecurityTokenRegistry(signer).setProtocolFactory(STFactoryAddress, major, minor, patch)
      .then(console.log, console.error);
  },
  generateSecurityToken: () => {
    let name = 'Polymath';
    let ticker = 'POLY';
    let tokenDetails = '';
    let divisible = true;
    contractSecurityTokenRegistry(signer)['generateSecurityToken(string,string,string,bool)'](name, ticker, tokenDetails, divisible)
      .then(console.log, console.error);
  },
};
runMethod();