import * as express from 'express'
import * as ethers from 'ethers'
import {T, TG, $} from '@jacob-haskell-curry/core'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import {Controller} from '@solidity/deposit-key/Controller'
import {IERC20} from '@solidity/deposit-key/IERC20'
import {DeployDepositAddressSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/DeployDepositAddressSchedule'

TG.ControllerHandlers = {} as typeof TG['ControllerHandlers'];

let GetAccountTG = {
  QueryParmas: TG.Object({
    index: TG.Int.String(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ControllerHandlers {
      namespace GetAccount {
        let QueryParmas: typeof GetAccountTG['QueryParmas'];
      }
    }
  }
}
TG.ControllerHandlers.GetAccount = GetAccountTG;
let getAccount: (deployDepositAddressSchedule: DeployDepositAddressSchedule, jsonRpcProvider: () => ethers.providers.JsonRpcProvider) => express.RequestHandler;
getAccount = (deployDepositAddressSchedule, jsonRpcProvider) => (req, res, next) => {
  let {query} = req;
  new T.Promise.ES6(TG.ControllerHandlers.GetAccount.QueryParmas.asyncGuard(query))
    .then(({index}) => {
      let accountAddress = deployDepositAddressSchedule.getAccount(parseInt(index)).address;
      return (
        T.Promise.all(
          promisify(jsonRpcProvider().getBalance(accountAddress)),
          deployDepositAddressSchedule.store.promiseGasPrice,
        )
          .then(([balance, gasPrice]) => ({accountAddress, balance, gasPrice}))
      );
    })
    .then(_ => {
      res.send({
        accountAddress: _.accountAddress,
        balance: _.balance.toString(),
        gasPrice: _.gasPrice.toString(),
      })
    })
    .catch(next);
};

let AddAccountTG = {
  Body: TG.Object({
    index: TG.Int(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ControllerHandlers {
      namespace AddAccount {
        let Body: typeof AddAccountTG['Body'];
      }
    }
  }
}
TG.ControllerHandlers.AddAccount = AddAccountTG;
let addAccount: (deployDepositAddressSchedule: DeployDepositAddressSchedule) => express.RequestHandler;
addAccount = (deployDepositAddressSchedule) => (req, res, next) => {
  let {body} = req;
  T.Promise.resolve()
    .then(() => {
      if (TG.ControllerHandlers.AddAccount.Body.guard(body)) {
        return body;
      }
      throw new Error('s');
    })
    .then(({index}) => (
      deployDepositAddressSchedule.addAccount(index),
      res.send({})
    ))
    .catch(next);
};

let GetDepositAddressTG = {
  QueryParams: TG.Object({
    index: TG.Int.String(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ControllerHandlers {
      namespace GetDepositAddress {
        let QueryParams: typeof GetDepositAddressTG['QueryParams'];
      }
    }
  }
}
TG.ControllerHandlers.GetDepositAddress = GetDepositAddressTG;
let getDepositAddress: (contractController: () => Controller) => express.RequestHandler;
getDepositAddress = (contractController) => (req, res, next) => {
  let {query} = req;
  T.Promise.resolve()
    .then(() => new T.Promise.ES6(TG.ControllerHandlers.GetDepositAddress.QueryParams.asyncGuard(query)))
    .then(({index}) => (
      promisify(contractController().getDepositKey(index))
        .then(addressDepositAddress => {
          res.send({
            addressDepositAddress,
          });
        })
    ))
    .catch(next);
};

export {
  getAccount,
  addAccount,
  getDepositAddress,
}