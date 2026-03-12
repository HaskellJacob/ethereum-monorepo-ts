import * as express from 'express'
import * as ethers from 'ethers'
import {T, TG, $} from '@jacob-haskell-curry/core'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import {defaultRetryTransaction as retryTransaction, sendTransaction} from '@jacob-haskell-curry/ethereum/ethers/common'
import {DeployDepositAddressSchedule} from '@jacob-haskell-curry/ethereum/app/Schedule/DeployDepositAddressSchedule'
import {IERC20} from '@solidity/deposit-key/IERC20'
import BN from 'bignumber.js'
import {rpcApex} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {WebSocketPlus} from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
type RpcApex = typeof rpcApex;

TG.BEP20Handlers = {} as typeof TG['BEP20Handlers'];

let GetDepositAddressTG = {
  QueryParmas: TG.Object({
    index: TG.Int.String(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace BEP20Handlers {
      namespace GetDepositAddress {
        let QueryParmas: typeof GetDepositAddressTG['QueryParmas'];
      }
    }
  }
}
TG.BEP20Handlers.GetDepositAddress = GetDepositAddressTG;
let getDepositAddress: (entropy: Uint8Array) => express.RequestHandler;
getDepositAddress = (entropy) => (req, res, next) => {
  let {query} = req;
  new T.Promise.ES6(TG.BEP20Handlers.GetDepositAddress.QueryParmas.asyncGuard(query))
    .then(({index}) => {
      let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
      let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
      let depositAddress = DeployDepositAddressSchedule.getAccount(seedNode, parseInt(index)).address;
      return (
        T.Promise.resolve()
          .then(() => res.send({
            depositAddress
          }))
      );
    })
    .catch(next);
};

let SweepTokenTG = {
  Body: TG.Object({
    index: TG.Int(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace BEP20Handlers {
      namespace SweepToken {
        let Body: typeof SweepTokenTG['Body'];
      }
    }
  }
}
TG.BEP20Handlers.SweepToken = SweepTokenTG;
let sweepToken: (entropy: Uint8Array, signer: (privateKey?: T.String) => ethers.Wallet, contractToken: (privateKey?: T.String) => IERC20, privateKeyWallet: T.String, privateKeyOperator: T.String) => express.RequestHandler;
sweepToken = (entropy, signer, contractToken, privateKeyWallet, privateKeyOperator) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.BEP20Handlers.SweepToken.Body.asyncGuard(body))
    .then(({index}) => {
      let mnemonicPhrase = ethers.utils.entropyToMnemonic(entropy);
      let seedNode = ethers.utils.HDNode.fromMnemonic(mnemonicPhrase);
      let accountNode = DeployDepositAddressSchedule.getAccount(seedNode, index);
      let addressWallet = signer(privateKeyWallet).address;
      return (
        promisify(contractToken().balanceOf(accountNode.address))
          .then(balanceAccout => (
            T.Promise.all(
              promisify(contractToken(accountNode.privateKey).estimateGas.transfer(addressWallet, balanceAccout))
                .then(_ => _.mul(2)),
              promisify(signer().provider.getGasPrice()),
            )
              .then(([gasLimit, gasPrice]) => (
                T.Promise.all(
                  gasLimit.mul(gasPrice),
                  promisify(signer().provider.getBalance(accountNode.address))
                )
                  .then(([gas, balanceBNB]) => gas.sub(balanceBNB))
                  .then(value => {
                    if (value.isNegative() || value.isZero()) {
                      return T.Promise.resolve();
                    }
                    return 0 ||
                    promisify(retryTransaction(signer(privateKeyOperator))((nonce, gasPrice) => (
                      sendTransaction(signer(privateKeyOperator), {
                        gasPrice,
                        to: accountNode.address,
                        gasLimit,
                        data: '0x',
                        nonce,
                        value,
                      })
                    )))
                      .then(() => {
                        res.send({
                          value: value.toString(),
                        });
                      });
                  })
              ))
          ))
      );
    })
    .catch(next);
};

let WithdrawTG = {
  Body: TG.Object({
    AccountId: TG.Int(),
    //Amount: TG.Number(),
    //ExternalAddress: TG.String(),
    TicketNumber: TG.Int(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace BEP20Handlers {
      namespace Withdraw {
        let Body: typeof WithdrawTG['Body'];
      }
    }
  }
}
TG.BEP20Handlers.Withdraw = WithdrawTG;
let WithdrawTicketIds = {/*1506: true*/};
let withdraw: 
  (_: {
    getAccount: (AccountId: T.Int) => ethers.utils.HDNode;
    signer: (privateKey?: string) => ethers.Wallet;
    contractToken: (privateKey?: string) => IERC20;
    privateKeyOperator: string;
    privateKeyWallet: string;
    tokenDecimals: T.Int;
    rpcApex: RpcApex;
    wsPlus: WebSocketPlus;
  }) => 
  express.RequestHandler;
withdraw = ({getAccount, signer, contractToken, privateKeyOperator, privateKeyWallet, tokenDecimals, rpcApex, wsPlus}) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.BEP20Handlers.Withdraw.Body.asyncGuard(body))
    .then(({AccountId, /*Amount, ExternalAddress,*/ TicketNumber}) => {
      if (!!(WithdrawTicketIds[TicketNumber])) {
        return T.Promise.reject(new Error('The ticket has been processed.'));
      }
      let WithdrawTransactionDetails = {// SubmitWithdrawForm
        IsSucessful: false,
        WaitForConfirmation: false,
        ErrorStr: '',
        ReplyObject: '',
        ExternalAddress: '',
        Amount: 0,
        TransactionId: '',
        RequestCode: '',
      };
      let addressWallet = signer(privateKeyWallet).address;
      return 0 ||
      promisify(Promise.all([
        contractToken().balanceOf(addressWallet),
        rpcApex.send(0, 'GetWithdrawTicket', {
          OMSId: 1,
          AccountId,
          TicketId: TicketNumber,
          RequestCode: undefined,
        })(wsPlus.ws)
          .then(resp => {
            if (resp.isError) {
              throw new Error(resp.errormsg);
            } else {
              return resp;
            }
          })
      ]))
        .then(([balance, ticket]) => {
          WithdrawTransactionDetails.RequestCode = ticket.RequestCode;
          if (ticket.Status === 'FullyProcessed' || ticket.Status === 'Failed' || ticket.Status === 'Rejected' || ticket.Status === 'AdminCancelled' || ticket.Status === 'Submitted') {
            return T.Promise.reject(new Error(`The ticket cannot be processed because its status is ${ticket.Status}.`));
          }
          let {ExternalAddress} = TG.Apex.WithdrawTransactionDetails().parse(ticket.WithdrawTransactionDetails);
          let {Amount} = ticket;
          WithdrawTransactionDetails.ExternalAddress = ExternalAddress;
          WithdrawTransactionDetails.Amount = Amount;
          let amount = ethers.BigNumber.from(new BN(Amount).times(new BN(10).pow(tokenDecimals)).toString(10));
          if (amount.lte(balance))
            return T.Promise.resolve();
          let account = getAccount(AccountId);
          return 0 ||
          promisify(
            contractToken().balanceOf(account.address)
              .then(balanceAccount => {
                if (balance.add(balanceAccount).lt(amount))
                  return T.Promise.reject(new Error('The wallet lacks fund.'));
                return 0 ||
                promisify(
                  Promise.all([
                    signer().getGasPrice(),
                    contractToken(account.privateKey).estimateGas.transfer(addressWallet, balanceAccount).then(_ => _.mul(2)),
                  ])
                    .then(([gasPrice, gasLimit]) => (
                      Promise.all([
                        gasPrice.mul(gasLimit),
                        signer().provider.getBalance(account.address),
                      ])
                        .then(([gas, balanceBNB]) => gas.sub(balanceBNB))
                        .then(value => {
                          if (value.isNegative() || value.isZero()) {
                            return Promise.resolve();
                          }
                          return 0 ||
                          retryTransaction(signer(privateKeyOperator))((nonce, gasPrice) => (
                            sendTransaction(signer(privateKeyOperator), {
                              gasPrice,
                              to: account.address,
                              gasLimit: 5e4,
                              data: '0x',
                              nonce,
                              value,
                            })
                          ))
                            .then(console.log, console.error)
                        })
                    ))
                    .then(() => (
                      retryTransaction(signer(account.privateKey))((nonce, gasPrice) => (
                        contractToken(account.privateKey).transfer(addressWallet, balanceAccount, {nonce, gasPrice})
                      ))
                        .then(console.log, console.error)
                    ))
                )
              })
          )
        })
        .then(() => {
          let {ExternalAddress, Amount} = WithdrawTransactionDetails;
          return 0 ||
          promisify(retryTransaction(signer(privateKeyWallet))((nonce, gasPrice) => (
            contractToken(privateKeyWallet).transfer(
              ExternalAddress, new BN(Amount).times(new BN(10).pow(tokenDecimals)).toString(10), {nonce, gasPrice}
            )
          )))
            .then(tx => {
              console.log(tx);
              WithdrawTicketIds[TicketNumber] = true;
              WithdrawTransactionDetails.TransactionId = tx.hash;
              WithdrawTransactionDetails.IsSucessful = true;
              WithdrawTransactionDetails.ReplyObject = `created for BSC Mainnet. https://bscscan.com/tx/${tx.hash}`;
            });
        })
        .then(() => {//
          new Promise(r => setTimeout(r, 7e3))
            .then(() => (
              rpcApex.send(0, 'SubmitWithdrawTicketComment', {
                Comment: `The transaction hash is ${WithdrawTransactionDetails.TransactionId}`,
                TicketId: TicketNumber,
                TicketCode: WithdrawTransactionDetails.RequestCode,
                OperatorId: 1,
                OMSId: 1,
              })(wsPlus.ws)
                .then(resp => {
                  console.log(resp);
                  if (resp.isError) {
                    throw new Error(resp.errormsg);
                  } else {
                    return resp;
                  }
                })
            ))
            .then(() => (
              rpcApex.send(0, 'MarkWithdrawTicketAsConfirmed', {
                OMSId: 1,
                TicketId: TicketNumber,
              })(wsPlus.ws)
                .then(resp => {
                  console.log(resp);
                  if (resp.isError) {
                    throw new Error(resp.errormsg);
                  } else {
                    return resp;
                  }
                })
            ))
            .catch(console.error)
        })
        .catch(reason => {
          let err = '';
          if (reason instanceof Error)
            err = reason.message;
          else
            err = `${reason}`;
          WithdrawTransactionDetails.ErrorStr = err;
        })
        .then(() => {
          res.send(WithdrawTransactionDetails);
        })
    })
    .catch(next);
};

export {
  getDepositAddress,
  sweepToken,
  withdraw,
}