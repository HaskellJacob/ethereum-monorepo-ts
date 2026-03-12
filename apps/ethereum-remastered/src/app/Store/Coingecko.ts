import {T, TG, $} from '@jacob-haskell-curry/core'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import {rpcApex, RpcApex, wsPlusPublicList} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {WebSocketPlus} from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'

let wsPlus = wsPlusPublicList[0];

let InstrumentIdsBySymbol: T.Object.Record<[Symbol: T.String][0], [InstrumentId: T.Int][0]> = {
  'DIGau_USDT': 32,
};
let ProductPairsByInstrumentSymbol: T.Object.Record<[Symbol: T.String][0], [ProductPair: {
  BaseProduct: T.String;
  QuoteProduct: T.String;
}][0]> = {
  'DIGau_USDT': {
    BaseProduct: 'DIGau',
    QuoteProduct: 'USDT',
  },
};

interface Ticker {
  "ticker_id": T.String;
  "base_currency": T.String;
  "target_currency": T.String;
  "last_price": T.Number.String;
  "base_volume": T.Number.String;
  "target_volume": T.Number.String;
  "bid": T.Number.String;
  "ask": T.Number.String;
  "high": T.Number.String;
  "low": T.Number.String;
}
let tickers: Ticker[] = [];
let stopUpdateTickers = (function updateTickers(state = {shouldStop: false}): [stopUpdate: () => void][0] {
  if (state.shouldStop)
    return () => {};
  try {
    let promise = T.Promise.resolve();
    for (let Symbol in InstrumentIdsBySymbol) {
      let InstrumentId = InstrumentIdsBySymbol[Symbol];
      let Pair = ProductPairsByInstrumentSymbol[Symbol];
      if (typeof Pair === 'undefined')
        continue;
      promise = promise.then(() => (
        promisify(rpcApex.send(0, 'GetLevel1', {
          OMSId: 1,
          InstrumentId,
        })(wsPlus.ws))
          .then(resp => {
            if (resp.isError) {
              throw new Error(resp.errormsg);
            } else {
              return resp;
            }
          })
          .then(level1Data => {
            let ticker = tickers.find(ticker => ticker.ticker_id === Symbol);
            if (typeof ticker === 'undefined') {
              tickers.push({
                ticker_id: Symbol,
                base_currency: Pair.BaseProduct,
                target_currency: Pair.QuoteProduct,
                last_price: `${level1Data.LastTradedPx}`,
                base_volume: `${level1Data.Rolling24HrVolume}`,
                target_volume: `${level1Data.Rolling24HrNotional}`,
                bid: `${level1Data.BestBid}`,
                ask: `${level1Data.BestOffer}`,
                high: `${level1Data.SessionHigh}`,
                low: `${level1Data.SessionLow}`,
              });
            } else {
              Object.assign(ticker, {
                ticker_id: Symbol,
                base_currency: Pair.BaseProduct,
                target_currency: Pair.QuoteProduct,
                last_price: `${level1Data.LastTradedPx}`,
                base_volume: `${level1Data.Rolling24HrVolume}`,
                target_volume: `${level1Data.Rolling24HrNotional}`,
                bid: `${level1Data.BestBid}`,
                ask: `${level1Data.BestOffer}`,
                high: `${level1Data.SessionHigh}`,
                low: `${level1Data.SessionLow}`,
              });
            }
          })
      ));
    }
    promise = promise.catch(console.error);
    //promise = promise.then(() => {console.log(tickers)});
    promise = promise.then(() => T.Promise.await(r => setTimeout(r, 5e3)));
    promise = promise.then(() => {
      updateTickers(state);
    });
    return () => {state.shouldStop = true};
  } catch (err) {
    return () => {};
  }
})();

//setTimeout(stopUpdateTickers, 30e3);

export {
  InstrumentIdsBySymbol,
  tickers,
  stopUpdateTickers,
}