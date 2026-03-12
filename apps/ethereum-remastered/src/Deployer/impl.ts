import {T, $} from '@jacob-haskell-curry/core'
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import * as childProcess from 'child_process'
import * as path from 'path'
import * as ethers from 'ethers'

declare namespace Deployer {
  interface Config {
    msDelay: T.Int;
    onDeploy?: (identifer: T.String, contract: ethers.Contract) => T.Any;
  }
  type Deploy<TComplete extends string = never> = (
    <TPending extends string = never>(pendingDeployments: Record<TPending, Deployment<TComplete>>) =>
    [TPending] extends [never] ?
    Promise<Record<TComplete, ethers.Contract>> :
    Promise<Deploy<TComplete | TPending>>
  );
  interface Deployment<TComplete extends string> {
    (contracts: Record<TComplete, ethers.Contract>): Promise<ethers.Contract>;
  }
}
class Deployer {
  private msDelay: T.Int;
  private onDeploy: (identifer: T.String, contract: ethers.Contract) => T.Any;
  constructor(conf: Deployer.Config) {
    let {
      msDelay,
      onDeploy = (identifier, contract) => console.log(JSON.stringify({identifier, contract: contract.address}, null, 2))
    } = conf;
    this.msDelay = msDelay;
    this.onDeploy = onDeploy;
  }
  deploy: Deployer.Deploy = function (this: Deployer, pendingDeployments) {
    let {msDelay, onDeploy} = this;
    let promise = (
      (function deploy(pendingDeployments: Record<string, Deployer.Deployment<string>>, contracts: Record<string, ethers.Contract> = {})
      : Promise<Record<string, ethers.Contract>> | Promise<Deployer.Deploy<string>> {
        let pendingIdentifiers = Object.keys(pendingDeployments);
        if (pendingIdentifiers.length == 0) {
          return Promise.resolve(contracts);
        }
        let promise = (
          pendingIdentifiers.reduce((promise, identifier) => (
            promise.then(contracts => (
              pendingDeployments[identifier](contracts)
                .then(contract => (
                  Promise.resolve()
                    .then(() => onDeploy(identifier, contract))
                    .then(() => contract)
                ))
                .then<typeof contracts>(contract => Object.assign(contracts, {[identifier]: contract}))
                .then(nextContracts => (
                  new Promise.ES6(r => setTimeout(r, msDelay))
                    .then(() => nextContracts)
                ))
            ))
          ), Promise.resolve(contracts))
            .then<Deployer.Deploy<string>>(nextContracts => (
              (nextPendingDeployments => deploy(nextPendingDeployments, nextContracts)) as Deployer.Deploy<string>
            ))
        );
        return promise;
      })(pendingDeployments)
    );
    return $.placeholder(promise);
  }
}

export {Deployer}
export default Deployer