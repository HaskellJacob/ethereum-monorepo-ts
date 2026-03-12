import * as ethers from 'ethers'

interface Deployment<TComplete extends string> {
  (contracts: Record<TComplete, ethers.Contract>): Promise<ethers.Contract>;
}
type Deploy<TComplete extends string = never> = (
  <TPending extends string = never>(pendingDeployments: Record<TPending, Deployment<TComplete>>) =>
  [TPending] extends [never] ?
  Promise<Record<TComplete, ethers.Contract>> :
  Promise<Deploy<TComplete | TPending>>
);
declare namespace Deploy {
  interface Config {
    msDelay: number;
  }
  interface Request extends Config {
    onDeploy?: (identifer: string, contract: ethers.Contract) => any;
  }
  type Signature = (req: Deploy.Request) => Deploy;
}
let deploy: Deploy.Signature;
deploy = conf => pendingDeployments => {
  let {
    msDelay,
    onDeploy = (identifier, contract) => console.log(JSON.stringify({identifier, contract: contract.address}, null, 2))
  } = conf;
  let promise = (
    (function deploy(pendingDeployments: Record<string, Deployment<string>>, contracts: Record<string, ethers.Contract> = {})
    : Promise<Record<string, ethers.Contract>> | Promise<Deploy<string>> {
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
                new Promise(r => setTimeout(r, msDelay))
                  .then(() => nextContracts)
              ))
          ))
        ), Promise.resolve(contracts))
          .then<Deploy<string>>(nextContracts => (
            (nextPendingDeployments => deploy(nextPendingDeployments, nextContracts)) as Deploy<string>
          ))
      );
      return promise;
    })(pendingDeployments)
  );
  return promise as any;
}

export {
  deploy, Deploy,
  Deployment,
}