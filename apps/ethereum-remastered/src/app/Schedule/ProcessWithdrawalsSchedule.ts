import {Schedule} from '@jacob-haskell-curry/ethereum/express/Schedule'
import {T, TG} from '@jacob-haskell-curry/core'
import {Abi} from '@jacob-haskell-curry/ethereum/Abi'
import '@jacob-haskell-curry/ethereum/Uint8Array/polyfill'
import * as ethers from 'ethers'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import {rpcApex, RpcApexRequest, RpcApexResponse} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {WebSocketPlus} from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import {getTickets} from '@jacob-haskell-curry/ethereum/app/Mock/ticket'
import {config} from '@local/config/app/main'
import {IERC20} from '@solidity/deposit-key/IERC20'
import BN from 'bignumber.js'
import * as common from '@jacob-haskell-curry/ethereum/ethers/common'
let {sendTransaction} = common;

let retryPeriod = 60e3;
let confirmations = 1;
let retryTransaction = (signer: ethers.Wallet) => common.retryTransaction({
  signer,
  retryPeriod,
  confirmations,
  getInitialGasPrice: () => signer.provider.getGasPrice(),
  updateGasPrice: gasPrice => signer.provider.getGasPrice(),
});

let getSomeTickets = getTickets(1000, config().apex.MinTicketNumber, 3, 3);

type WithdrawTicket = TG.TypeGuard.TValue<T.Function.Ret<typeof TG['Apex']['WithdrawTicket']>>;

type RpcApex = typeof rpcApex;
declare namespace ProcessWithdrawalsSchedule {
  interface Store {
    signer: (privateKey?: string) => ethers.Wallet;
    contractToken: (privateKey?: string) => IERC20;
    rpcApex: RpcApex;
    wsPlus: WebSocketPlus;
    ProductId: T.Int;
    StartIndex: T.Int;
    MinTicketNumber: T.Int;
    NextMinTicketNumber: T.Int;
    MaxTicketNumber: T.Int;
    tickets: {[TicketNumber: T.Int]: WithdrawTicket};
  }
}
class ProcessWithdrawalsSchedule extends Schedule<ProcessWithdrawalsSchedule.Store> {
  constructor(
    signer: () => ethers.Wallet, 
    contractToken: () => IERC20, 
    tokenDecimals: T.Int, 
    rpcApex: RpcApex, 
    wsPlus: WebSocketPlus, 
    ProductId: T.Int,
    TicketStep: T.Int, 
    MinTicketNumber: T.Int, 
    pollPeriod: T.Int
  ) {
    super({
      identifier: ['ProcessWithdrawalsSchedule'],
      store: {
        signer,
        contractToken,
        rpcApex,
        wsPlus,
        ProductId,
        StartIndex: 0,
        NextMinTicketNumber: MinTicketNumber,
        MinTicketNumber,
        MaxTicketNumber: Infinity,
        tickets: {},
      },
      onStop: function (this) {
        console.log(`Schedule "${this.identifier}" is stopped.`);
      },
      onIterate: function (this: ProcessWithdrawalsSchedule, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        let {contractToken, rpcApex, wsPlus, ProductId} = store;
        console.log({schedule: 'ProcessWithdrawalsSchedule', index, StartIndex: store.StartIndex});
        let promise = T.Promise.resolve();
        for (let key in store.tickets) {
          let TicketNumber = parseInt(key);
          let ticket = store.tickets[TicketNumber];
          promise = promise.then(() => (
            promisify(rpcApex.send(0, 'GetWithdrawTicket', {
              OMSId: ticket.OMSId,
              AccountId: ticket.AccountId,
              TicketId: ticket.TicketNumber,
              RequestCode: undefined,
            })(wsPlus.ws))
              .then(resp => {
                if (resp.isError) {
                  throw new Error(resp.errormsg);
                } else {
                  let ticket = resp;
                  return ticket;
                }
              })
              //.then(ticket => (console.log(ticket), ticket))
              .then(ticket => (
                processTicket(store, tokenDecimals, ticket, false)
                  .catch(reason => (console.error(reason), {didProcess: true}['didProcess']))
                  .then(didProcess => (
                    didProcess ?
                    new T.Promise.ES6(r => setTimeout(r, 2e2)) :
                    T.Promise.resolve()
                  ))
              ))
          ))
        }
        promise
          .then(() => (
            /*promisify(getSomeTickets(store.StartIndex, 10)).then(tickets => Object.assign(tickets.map(TicketNumber => ({TicketNumber}))))*/
            promisify(rpcApex.send(0, 'GetAllWithdrawTickets', {
              TicketId: null,
              ProductId,
              OMSId: 1,
              OperatorId: 1,
              StartIndex: store.StartIndex,
              Limit: TicketStep,
              Status: undefined,
            })(wsPlus.ws))
              .then(resp => {
                if (resp.isError) {
                  throw new Error(resp.errormsg);
                } else {
                  let tickets = resp;
                  return tickets;
                }
              })
          ))
          .then(tickets => {
            let n = tickets.length;
            tickets = tickets.filter(_ => store.MinTicketNumber < _.TicketNumber && _.TicketNumber < store.MaxTicketNumber) as typeof tickets;
            if (tickets.length == 0) {
              store.StartIndex = 0;
              store.MinTicketNumber = store.NextMinTicketNumber;
              store.MaxTicketNumber = Infinity;
            } else {
              store.MaxTicketNumber = tickets[tickets.length - 1].TicketNumber;
              if (store.StartIndex == 0)
                store.NextMinTicketNumber = tickets[0].TicketNumber;
              store.StartIndex += n;
            }
            console.log({tickets: tickets.length});
            return (
              tickets.reduce((promise, ticket) => (
                promise.then(() => (
                  T.Promise.resolve()
                    .then(() => {
                      console.log(`process ticket ${ticket.TicketNumber}`);
                      return processTicket(store, tokenDecimals, ticket);
                    })
                    .catch(reason => (console.error(reason), {didProcess: true}['didProcess']))
                    .then(didProcess => (
                      didProcess ?
                      new T.Promise.ES6(r => setTimeout(r, 2e2)) :
                      T.Promise.resolve()
                    ))
                ))
              ), T.Promise.resolve())
            );
          })
          .catch(console.error)
          .then(() => new T.Promise.ES6(r => setTimeout(r, pollPeriod)))
          .then(next);
      },
      onWait: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
        new T.Promise.ES6(r => setTimeout(r, 10e3)).then(next);
      },
    });
  }
  init(self: ProcessWithdrawalsSchedule) {
  }
}

let processTicket: (
  (store: ProcessWithdrawalsSchedule.Store, tokenDecimals: T.Int, ticket: WithdrawTicket, isNew?: T.Bool) =>
  T.Promise<[didProcess: T.Bool][0]>
);
processTicket = (store, tokenDecimals, ticket, isNew = true) => {
  if (ticket.Status === 'AdminProcessing' || ticket.Status === 'New' || ticket.Status === 'PendingSubmission') {
    let WithdrawTransactionDetails = TG.Apex.WithdrawTransactionDetails().parse(ticket.WithdrawTransactionDetails);
    let {ExternalAddress} = WithdrawTransactionDetails;
    return (
      T.Promise.resolve()
        .then(() => (
          promisify(store.rpcApex.send(0, 'UpdateWithdrawTicket', {
            ...ticket,
            Status: 'SystemProcessing',
          })(store.wsPlus.ws))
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
          promisify(retryTransaction(store.signer())((nonce, gasPrice) => (
            store.contractToken().transfer(
              ExternalAddress, new BN(ticket.Amount).times(new BN(10).pow(tokenDecimals)).toString(), {nonce, gasPrice}
            )
          )))
            .then(tx => {
              console.log(tx);
              WithdrawTransactionDetails.TxId = tx.hash;
              WithdrawTransactionDetails.Confirmed = true;
            })
            .catch((reason) => (
              promisify(store.rpcApex.send(0, 'UpdateWithdrawTicket', {
                ...ticket,
                Status: 'Failed',
              })(store.wsPlus.ws))
                .then(resp => {
                  console.log(resp);
                  if (resp.isError) {
                    throw new Error(resp.errormsg);
                  }
                  throw reason;
                })
            ))
        ))
        .then(() => (
          promisify(new Promise<void>((resolve, reject) => {
            ;(function loop0(i = 0) {
              try {
                if (!(i < 3)) {
                  reject(new Error('The withdraw ticket cannot be updated.'));
                } else {
                  store.rpcApex.send(0, 'SubmitWithdrawTicketComment', {
                    Comment: `The transaction hash is ${WithdrawTransactionDetails.TxId}`,
                    TicketId: ticket.TicketNumber,
                    TicketCode: ticket.RequestCode,
                    OperatorId: 1,
                    OMSId: 1,
                  })(store.wsPlus.ws)
                    .then(resp => {
                      console.log(resp);
                      if (resp.isError) {
                        throw new Error(resp.errormsg);
                      } else {
                        return resp;
                      }
                    })
                    .then(() => new Promise(r => setTimeout(r, 3e3)))
                    .then(() => (
                      store.rpcApex.send(0, 'MarkWithdrawTicketAsConfirmed', {
                        OMSId: ticket.OMSId,
                        TicketId: ticket.TicketNumber,
                      })(store.wsPlus.ws)
                    ))
                    .then(resp => {
                      console.log(resp);
                      if (resp.isError) {
                        throw new Error(resp.errormsg);
                      } else {
                        return resp;
                      }
                    })
                    .then(() => resolve())
                    .catch(() => (
                      new Promise(r => setTimeout(r, 10e3))
                        .then(() => loop0(i + 1))
                    ));
                }
              } catch (err) {
                reject(err);
              }
            })();
          }))
        ))
        .then(
          () => {
            if (!isNew) {
              delete store.tickets[ticket.TicketNumber];
            }
          },
          reason => {
            console.error(reason);
            if (isNew) {
              store.tickets[ticket.TicketNumber] = ticket;
            }
          }
        )
        .then(() => true)
    );
  } else if (
    ticket.Status === 'FullyProcessed' ||
    ticket.Status === 'AdminCancelled' ||
    ticket.Status === 'Failed'
  ) {
    if (!isNew) {
      delete store.tickets[ticket.TicketNumber];
    }
  } else {
    if (isNew) {
      store.tickets[ticket.TicketNumber] = ticket;
    } else {
      let timestamp = new Date(ticket.LastUpdateTimestamp);
      console.log({time: timestamp.toUTCString()})
    }
  }
  return T.Promise.resolve(false);
};

export {ProcessWithdrawalsSchedule}
export default ProcessWithdrawalsSchedule