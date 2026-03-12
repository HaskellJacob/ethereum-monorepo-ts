import fetch from 'node-fetch'

type Payloads = {
  [method: string]: {
    params: any[];
  };
}
declare namespace JsonRpcProvider {
  interface Options {
    url: string;

  }
}
type DefaultPayloads = {
  'eth_getBalance': {
    params: [addr: string, tag?: 'latest' | 'earliest' | 'pending'];
  };
  'eth_call': {
    params: [{
      from: null;
      to: string;
      data: string;
    }, 'latest' | 'earliest' | 'pending']
  };
  'eth_sendRawTransaction': {
    params: [data: string]
  }
}
class JsonRpcProvider<TPayloads extends Payloads = DefaultPayloads> {
  url: string;
  constructor(opts: JsonRpcProvider.Options) {
    this.url = opts.url;
  }
  send: <TMethod extends keyof TPayloads>(this: this, method: TMethod, params: TPayloads[TMethod]['params']) => any = (
    function (this, method, params) {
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
            id: 1,
          }),
        })
          .then(_ => _.json())
      );
    }
  );
}

export {JsonRpcProvider}