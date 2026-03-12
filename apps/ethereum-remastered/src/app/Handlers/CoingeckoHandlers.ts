import * as express from 'express'
import * as ethers from 'ethers'
import {T, TG, $} from '@jacob-haskell-curry/core'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import {RpcApex} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {WebSocketPlus} from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import * as Coingecko from '@jacob-haskell-curry/ethereum/app/Store/Coingecko'

TG.CoingeckoHandlers = {} as typeof TG['CoingeckoHandlers'];

let GetOrderbookTG = {
  QueryParmas: TG.Object({
    ticker_id: TG.String(),
    depth: TG.Int.String(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace CoingeckoHandlers {
      namespace GetOrderbook {
        let QueryParmas: typeof GetOrderbookTG['QueryParmas'];
      }
    }
  }
}
TG.CoingeckoHandlers.GetOrderbook = GetOrderbookTG;
let getOrderbook: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
getOrderbook = (rpcApex, wsPlus) => (req, res, next) => {
  let {query} = req;
  new T.Promise.ES6(TG.CoingeckoHandlers.GetOrderbook.QueryParmas.asyncGuard(query))
    .then(({ticker_id, depth}) => {
      let InstrumentId = Coingecko.InstrumentIdsBySymbol[ticker_id];
      if (typeof InstrumentId === 'undefined') {
        throw new Error(`The ticker ID "${ticker_id}" is not available.`)
      } else {
        return (
          promisify(rpcApex.send(0, 'GetL2Snapshot', {
            OMSId: 1,
            InstrumentId,
            Depth: parseInt(depth),
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(orders => {
              type Order = [price: T.Number.String, quantity: T.Number.String];
              let bids: Order[] = [];
              let asks: Order[] = [];
              orders.forEach(order => {
                if (order['9'] == 0) {
                  bids.push([`${order['6']}`, `${order['8']}`]);
                } else if (order['9'] == 1) {
                  asks.push([`${order['6']}`, `${order['8']}`]);
                }
              });
              let timestamp = Math.floor(Date.now() * 1e-3);
              if (orders.length != 0) {
                timestamp = Math.floor(orders[0]['2'] * 1e-3);
              }
              return {
                ticker_id,
                timestamp: `${timestamp}`,
                bids,
                asks,
              };
            })
        );
      }
    })
    .then(payload => {
      res.send(payload);
    })
    .catch(next);
};

let GetTickersTG = {
  QueryParmas: TG.Object({})
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace CoingeckoHandlers {
      namespace GetTickers {
        let QueryParmas: typeof GetTickersTG['QueryParmas'];
      }
    }
  }
}
TG.CoingeckoHandlers.GetTickers = GetTickersTG;
let getTickers: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
getTickers = (rpcApex, wsPlus) => (req, res, next) => {
  let {query} = req;
  new T.Promise.ES6(TG.CoingeckoHandlers.GetTickers.QueryParmas.asyncGuard(query))
    .then(() => {
      res.send(Coingecko.tickers);
    })
    .catch(next);
};

let GetTradeHistoryTG = {
  QueryParmas: TG.Object({
    ticker_id: TG.String(),
    limit: TG.Optional(TG.Int.String()),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace CoingeckoHandlers {
      namespace GetTradeHistory {
        let QueryParmas: typeof GetTradeHistoryTG['QueryParmas'];
      }
    }
  }
}
TG.CoingeckoHandlers.GetTradeHistory = GetTradeHistoryTG;
let getTradeHistory: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
getTradeHistory = (rpcApex, wsPlus) => (req, res, next) => {
  let {query} = req;
  new T.Promise.ES6(TG.CoingeckoHandlers.GetTradeHistory.QueryParmas.asyncGuard(query))
    .then(({ticker_id, limit}) => {
      let Limit = 500;
      if (typeof limit !== 'undefined') {
        let nextLimit = parseInt(limit);
        if (nextLimit < Limit)
          Limit = nextLimit;
      }
      let InstrumentId = Coingecko.InstrumentIdsBySymbol[ticker_id];
      if (typeof InstrumentId === 'undefined')
        throw new Error(`The ticker ID "${ticker_id}" is not supported.`);
      return 0 ||
      promisify(rpcApex.send(0, 'GetTradesHistory', {
        OMSId: 1,
        InstrumentId,
        Depth: Limit,
        StartIndex: 0,
        AccountId: undefined,
        StartTimestamp: undefined,
        EndTimestamp: undefined,
        UserId: undefined,
        TradeId: undefined,
        OrderId: undefined,
        ExecutionId: undefined,
      })(wsPlus.ws))
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(trades => {
          let payload: Record<'buy' | 'sell', {
            "trade_id": T.Int;
            "price": T.Number.String;
            "base_volume": T.Number.String;
            "target_volume": T.Number.String;
            "trade_timestamp": T.Int.String;
            "type": "buy" | 'sell';
          }[]> = {
            buy: [],
            sell: [],
          };
          trades.forEach(trade => {
            let timestamp = Math.floor(trade.TradeTimeMS * 1e-3);
            if (trade.Side === 'Sell') {
              payload.sell.push({
                trade_id: trade.TradeId,
                price: `${trade.Price}`,
                base_volume: `${trade.Quantity}`,
                target_volume: `${trade.Value}`,
                trade_timestamp: `${timestamp}`,
                type: 'sell'
              });
            } else if (trade.Side === 'Buy') {
              payload.buy.push({
                trade_id: trade.TradeId,
                price: `${trade.Price}`,
                base_volume: `${trade.Quantity}`,
                target_volume: `${trade.Value}`,
                trade_timestamp: `${timestamp}`,
                type: 'buy'
              });
            }
          })
          res.send(payload);
        });
    })
    .catch(next);
};

export {
  getOrderbook,
  getTickers,
  getTradeHistory,
}