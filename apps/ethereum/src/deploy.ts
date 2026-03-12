import * as ethers from 'ethers'
import {deployment} from '@local/config/deploy'
import * as config from '@local/config/common'

let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);
let signerDeployer = new ethers.Wallet(config.privateKeyDeployer, jsonRpcProvider);

deployment(signerDeployer)
  .then(contracts => (
    Object.keys(contracts).reduce((acc, identifier) => (
      Object.assign(acc, {[identifier]: contracts[identifier].address})
    ), {} as Record<string, string>)
  ))
  .then(console.log, console.error);