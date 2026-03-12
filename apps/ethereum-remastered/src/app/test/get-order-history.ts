import { WebSocketPlus } from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import { RpcApex } from '@jacob-haskell-curry/ethereum/WebSocket/Rpc/RpcApex'
import WebSocket from 'ws'
import { T, TG, $ } from '@jacob-haskell-curry/core'
import {config} from '@local/config/app/main'
import BN from 'bignumber.js'
import {rpcApex, wsPlus, wsPlusPublicList, wsPlusPublic as wsPlusPublicThunk} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import * as fs from 'fs'

let wsPlusPublic = wsPlusPublicThunk();

type Order = TG.TypeGuard.TValue<ReturnType<typeof TG['Apex']['Order']>>
function getOrdersHistory(blobpathOut: string) {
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
          fs.writeFileSync(blobpathOut, JSON.stringify(orders, null, 2));
          console.log(`written ${orders.length} orders`);
        })
    ))
}