import { WebSocketPlus } from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import { RpcApex } from '@jacob-haskell-curry/ethereum/WebSocket/Rpc/RpcApex'
import WebSocket from 'ws'
import { T, TG, $ } from '@jacob-haskell-curry/core'
import {config} from '@local/config/app/main'
import BN from 'bignumber.js'
import {rpcApex, wsPlus, wsPlusPublicList, wsPlusPublic as wsPlusPublicThunk} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import * as fs from 'fs'

let wsPlusPublic = wsPlusPublicThunk();

;(function loop(i = 0) {
  let AccountId = 7668;
  console.log(`loop ${i}`);
  rpcApex.send(0, 'CreateDepositTicket', {
    "AccountProviderId": 59,
    "AccountId": 7668,
    "AssetId": 5,
    "Amount": 321,
    "OMSId": 1,
    //"AssetName": "TESTPRODUCT",
    OperatorId: 1,
    //"RequestUser": 3569,
    DepositInfo: JSON.stringify({
      TemplateType: 'Standard',
      Fullname: 'Raon Lee',
      Comments: 'jaocbtest',
    }),
    "Status": "New"
  })(wsPlus.ws)
    .then(resp => {
      console.log(resp);
      if (resp.isError) {
        console.log('isError = true');
        throw new Error(resp.errormsg);
      } else {
        console.log('isError = false');
        return resp.requestcode;
      }
    })
    .then((RequestCode) => (
      rpcApex.send(0, 'GetDepositTicket', {
        OMSId: 1,
        AccountId,
        RequestCode,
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
    .then(ticket => (
      rpcApex.send(0, 'UpdateDepositTicket', {
        ...ticket,
        Status: 'Accepted',
      })(wsPlus.ws)
        .then(console.log)
    ))
    .catch(console.error)
    .then(() => new Promise(r => setTimeout(r, 10e3)))
    .then(() => loop(i + 1));
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'GetL2Snapshot', {
        OMSId: 1,
        InstrumentId: 32,
        Depth: 3
      })(wsPlusPublicList[0].ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(console.log, console.log)
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      /*rpcApex.send(0, 'SetAccountConfig', {
        "AccountId": 6228,
        Config: [{Key: 'lol', Value: '.com'}]
      })(wsPlus.ws)*/
      rpcApex.send(0, 'GetAccountConfig', {
        "OMSId": 1,
        "AccountId": 6228,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(console.log, console.log)
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'RegisterNewUser', {
        UserInfo: {
          UserName: 'brocklesnar1001@qq.com',
          Email: 'brocklesnar1001@qq.com',
          passwordHash: 'Password123',
        },
        UserConfig: [],
        AffiliateTag: null,
        OperatorId: 1,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(console.log, console.log)
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'GetEmailSenderParams', {
        OperatorId: 1,
        TemplateName: 'SetPasswordNotification'
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(senderParams => {
          senderParams.ToAddresses.push('jacob@cryptosx.io', 'tony.szeto@green-x.io');
          senderParams.TemplateTokens.UserName = '小麻うまるmalojam';
          senderParams.TemplateTokens.Email = 'malojam@youtube.com';
          senderParams.TemplateTokens.TempPassword = 'https://www.youtube.com/@apateyourcupcake';
          senderParams.TemplateTokens.WebsiteURL = `https://green-exchange.io/login?pwnu_email=${senderParams.TemplateTokens.Email}`;
          console.log(senderParams);
          return 0 ||
          rpcApex.send(0, 'SendEmail', senderParams)(wsPlus.ws)
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(console.log);
        })
        .catch(console.error)
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'WebAuthenticateUser', {
        UserName: 'JacobTheProgrammer',
        Password: 'Password1234'
      })(wsPlusPublic.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(user => {
          console.log(user);
          return 0 ||
          rpcApex.send(0, 'GetLoggedInUserBySessionToken', {
            SessionToken: user.SessionToken
          })(wsPlus.ws)
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(console.log)
        })
        .catch(console.error)
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'GetUserInfo', {
        OMSId: 1,
        UserId: 17,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(user => {
          user.PendingEmailCode = 'lol.com';
          console.log(user);
          return 0 ||
          rpcApex.send(0, 'SetUserInfo', user)(wsPlus.ws)
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(console.log)
            .then(() => (
              rpcApex.send(0, 'GetUserInfo', {
                OMSId: 1,
                UserId: 17,
              })(wsPlus.ws)
                .then(resp => {
                  if (resp.isError) {
                    throw new Error(resp.errormsg);
                  } else {
                    return resp;
                  }
                })
                .then(console.log)
            ))
        })
        .catch(console.error)
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'GetTradesHistory', {
        OMSId: 1,
        InstrumentId: 32,
        AccountId: 0,
        Depth: 3,
        StartIndex: 0,
        UserId: 0,
        StartTimestamp: new Date('15 Jun 2024 04:02:59 GMT').getTime(),
        EndTimestamp: new Date('15 June 2024 04:26:33 GMT').getTime(),
        ExecutionId: undefined,
        TradeId: undefined,
        OrderId: undefined,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(trades => {
          trades.forEach(trade => {
            trade['timestamp'] = new Date(trade.TradeTimeMS).toUTCString();
          })
          console.log({
            trades,//: trades.map(_ => _['timestamp']),
            len: trades.length,
          });
        })
        .catch(console.error)
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'GetAllWithdrawTickets', {
        TicketId: null,
        ProductId: 12,
        OMSId: 1,
        OperatorId: 1,
        StartIndex: 0,
        Limit: 3,
        Status: undefined,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(console.log, console.log)
    ))
});

type Order = TG.TypeGuard.TValue<ReturnType<typeof TG['Apex']['Order']>>
;(function testApi() {
  let minDate = new Date('01 Jul 2024 00:00:00 GMT');
  let minTimestamp = minDate.getTime();
  //
  let orders: Order[] = [];
  let addOrder = (order: Order) => {
    let _order: Partial<Order> = order;
    delete _order['AccountName'];
    delete _order['UserName'];
    delete _order['IpAddress'];
    orders.push(order);
  }
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      new Promise<[StartIndex: T.Int][0]>((resolve, reject) => {
        ;(function loop0(StartIndex = 0, prevOrders: Order[] = [], shouldStop = false) {
          if (shouldStop) {
            resolve(StartIndex);
          } else {
            rpcApex.send(0, 'GetOrdersHistory', {
              "OMSId": 1,
              "AccountId": 0,
              "InstrumentId": 32,
              "UserId": 0,
              "OrderState": null,
              "ClientOrderId": 0,
              "OriginalOrderId": 0,
              "OriginalClientOrderId": 0,
              "Limit": 100,
              "StartIndex": StartIndex
            }, 20e3)(wsPlus.ws)
              .then(resp => {
                if (resp.isError) {
                  throw new Error(resp.errormsg);
                } else {
                  return resp;
                }
              })
              .then(currentOrders => {
                let timestamps: string[] = [];
                for (let i = 0; i != currentOrders.length; i++) {
                  let order = currentOrders[i];
                  if (order.ReceiveTime < minTimestamp) {
                    shouldStop = true;
                    break;
                  } else {
                    if (!(prevOrders.some(_ => order.OrderId == _.OrderId))) {
                      timestamps.push(new Date(order.ReceiveTime).toUTCString());
                      addOrder(order);
                    }
                  }
                }
                prevOrders = currentOrders;
                console.log(timestamps[0]);
              })
              .catch(console.error)
              .then(() => new Promise(r => setTimeout(r, 3e2)))
              .then(() => loop0(StartIndex + 100, prevOrders, shouldStop))
          }
          
        })();
        
      })
        .then(StartIndex => {
          console.log({StartIndex});
          fs.writeFileSync('a.json', JSON.stringify(orders, null, 2));
          console.log(`written ${orders.length} orders`);
        })
    ))
});

;(function testApi() {
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      rpcApex.send(0, 'GetWithdrawTicket', {
        OMSId: 1,
        TicketId: 1257,
        AccountId: 3819,
        RequestCode: undefined,
      })(wsPlus.ws)
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(_ => (console.log(_), _))
        .then(ticket => (
          rpcApex.send(0, 'UpdateWithdrawTicket', {
            ...ticket,
            Status: 'Failed',
          })(wsPlus.ws)
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(console.log)
        ))
        .catch(console.log)
    ))
})();