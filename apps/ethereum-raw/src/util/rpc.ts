import fetch from 'node-fetch'
import {Hex, encodeHex, decodeHex} from './hex'
import bigInt from 'big-integer'
type bigInt = bigInt.BigInteger;

type Extend<T, U extends T> = U;

declare namespace JsonRpcProvider {
  type BasePayloadSchema = {
    [method: string]: {
      params: any[];
    };
  };
  type PayloadSchema = Extend<BasePayloadSchema, {
    'eth_chainId': {
      params: [];
    };
    'eth_getBalance': {
      params: [addr: Hex, tag?: DefaultBlock];
    };
    'eth_call': {
      params: [{
        from: null;
        to: Hex;
        data: Hex;
      }, DefaultBlock?]
    };
    'eth_sendRawTransaction': {
      params: [data: string]
    }
  }>;
  type DefaultBlock = [blockNumber: string][0] | 'earliest' | 'latest' | 'safe' | 'finalized' | 'pending';
  interface Options {
    url: string;

  }
  interface Response {
    id: number;
    jsonrpc: '2.0',
    result: any;
  }
}
class JsonRpcProvider<TPayloadSchema extends JsonRpcProvider.BasePayloadSchema & JsonRpcProvider.PayloadSchema = JsonRpcProvider.PayloadSchema> {
  url: string;
  id: bigInt;
  constructor(opts: JsonRpcProvider.Options) {
    this.url = opts.url;
    this.id = bigInt(0);
  }
  send: <TMethod extends keyof TPayloadSchema>(this: this, method: TMethod, params: TPayloadSchema[TMethod]['params']) => Promise<JsonRpcProvider.Response> = (
    function (this, method, params) {
      let id = this.id;
      this.id = this.id.plus(1);
      return (
        fetch(this.url, {
          method: 'POST',
          headers: {
            'content-type': 'application/json'
          },
          body: JSON.stringify({
            jsonrpc: '2.0',
            method,
            params,
            id: id.toJSNumber(),
          }),
        })
          .then(_ => _.json())
      );
    }
  );
  eth_chainId: (this: this) => Promise<bigInt> = (
    function (this) {
      return (
        this.send('eth_chainId', [])
          .then(resp => {
            console.log(Object.assign(resp, {method: 'eth_chainId'}));
            if (typeof resp.result === 'string')
              return bigInt(resp.result.replace(/^0x/, ''), 16);
            throw new TypeError;
          })
      );
    }
  );
  eth_getBalance(addr: Uint8Array): Promise<bigInt> {
    return (
      this.send('eth_getBalance', [encodeHex(addr)])
        .then(resp => {
          console.log(Object.assign(resp, {method: 'eth_getBalance'}));
          if (typeof resp.result === 'string')
            return bigInt(resp.result.replace(/^0x/, ''), 16);
          throw new TypeError;
        })
    );
  }
  eth_call(
    req: {
      to: Uint8Array;
      data: Uint8Array;
    }
  ): Promise<Uint8Array> {
    return (
      this.send('eth_call', [{
        from: null,
        to: encodeHex(req.to),
        data: encodeHex(req.data)
      }])
        .then(resp => {
          console.log(Object.assign(resp, {method: 'eth_call'}));
          if (typeof resp.result === 'string')
            return decodeHex(resp.result);
          throw new TypeError;
        })
    );
  }
  eth_sendRawTransaction(serializedSignedTx: Uint8Array): Promise<Uint8Array> {
    return (
      this.send('eth_sendRawTransaction', [encodeHex(serializedSignedTx)])
        .then(resp => {
          console.log(Object.assign(resp, {method: 'eth_sendRawTransaction'}));
          if (typeof resp.result === 'string')
            return decodeHex(resp.result);
          throw new TypeError;
        })
    );
  }
}

export {JsonRpcProvider}