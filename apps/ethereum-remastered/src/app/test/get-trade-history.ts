import { WebSocketPlus } from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import { RpcApex } from '@jacob-haskell-curry/ethereum/WebSocket/Rpc/RpcApex'
import WebSocket from 'ws'
import { T, TG, $ } from '@jacob-haskell-curry/core'
import {config} from '@local/config/app/main'
import BN from 'bignumber.js'
import {rpcApex, wsPlus, wsPlusPublicList, wsPlusPublic as wsPlusPublicThunk} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import * as fs from 'fs'

let wsPlusPublic = wsPlusPublicThunk();
getTradesHistory('a.json');

type Trade = TG.TypeGuard.TValue<ReturnType<typeof TG['Apex']['Trade']>>
function getTradesHistory(blobpathOut: string) {
  let maxDate = new Date('01 Jul 2024 00:00:00 GMT');
  let minDate = new Date('29 Jun 2024 00:00:00 GMT');
  let maxTimestamp = maxDate.getTime();
  let minTimestamp = minDate.getTime();
  //
  let orders: Trade[] = [];
  let addOrder = (order: Trade) => {
    let _order: Partial<Trade> = order;
    delete _order['AccountName'];
    delete _order['UserName'];
    delete _order['TradeTime'];
    delete _order['SubAccountId'];
    delete _order['ClientOrderId'];
    delete _order['OrderTradeRevision'];
    delete _order['AdapterTradeId'];
    delete _order['CounterPartyClientUserId'];
    delete _order['NotionalProductId'];
    delete _order['NotionalRate'];
    delete _order['NotionalValue'];
    delete _order['NotionalHoldAmount'];
    //_order['Date'] = new Date(order.TradeTimeMS).toUTCString();
    orders.push(order);
  }
  new Promise(r => setTimeout(r, 7e3))
    .then(() => (
      new Promise<[StartIndex: T.Int][0]>((resolve, reject) => {
        let Depth = 100;
        ;(function loop0(StartIndex = 0, prevOrders: Trade[] = [], shouldStop = false) {
          if (shouldStop) {
            resolve(StartIndex);
          } else {
            rpcApex.send(0, 'GetTradesHistory', {
              OMSId: 1,
              InstrumentId: 32,
              AccountId: 0,
              Depth: Depth,
              StartIndex,
              UserId: 0,
              StartTimestamp: minTimestamp,
              EndTimestamp: maxTimestamp,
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
              .then(currentOrders => {
                //console.log(currentOrders);
                let timestamps: string[] = [];
                for (let i = 0; i != currentOrders.length; i++) {
                  let order = currentOrders[i];
                  if (order.TradeTimeMS < minTimestamp) {
                    shouldStop = true;
                    break;
                  } else {
                    if (!(prevOrders.some(_ => order.OrderId == _.OrderId))) {
                      if (timestamps.length == 0)
                        timestamps.push(new Date(order.TradeTimeMS).toUTCString());
                      addOrder(order);
                    }
                  }
                }
                if (currentOrders.length == 0)
                  shouldStop = true;
                prevOrders = currentOrders;
                console.log(timestamps[0]);
              })
              .catch(console.error)
              .then(() => new Promise(r => setTimeout(r, 3e2)))
              .then(() => loop0(StartIndex + Depth, prevOrders, shouldStop))
          }
          
        })();
        
      })
        .then(StartIndex => {
          console.log({StartIndex});
          fs.writeFileSync(blobpathOut, JSON.stringify(orders, null, 2));
          console.log(`written ${orders.length} trades`);
        })
    ))
}