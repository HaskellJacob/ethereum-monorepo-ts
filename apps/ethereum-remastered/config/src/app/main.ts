import * as path from 'path'
import * as fs from 'fs'
import * as yaml from 'yaml'
import {T, TG, $} from '@jacob-haskell-curry/core'

let blobpath = path.resolve(process.cwd(), 'config/yml/app/main.bep20.yml');
let configTG = TG.Object({
  nonce: TG.String(),
  secretKey: TG.String(),
  jsonRpcProviderUrl: TG.String(),
  jsonRpcProviderUrls: TG.Array(TG.String()),
  privateKeyOperator: TG.String(),
  nonceExpiryTime: TG.Int(),
  pollGasPricePeriod: TG.Int(),
  deployExpiryTime: TG.Int(),
  deployGasLimit: TG.Int(),
  tokenDecimals: TG.Int(),
  addressToken: TG.String(),
  addressController: TG.String(),
  privateKeyWallet: TG.String(),
  entropy: TG.String(),
  signingKey: TG.String(),
  httpBasePath: TG.String(),
  port: TG.Int(),
  cache: TG.Object({
    block: TG.Int(),
    blockStep: TG.Int(),
  }),
  apex: TG.Object({
    ws: TG.Object({
      gatewayUrl: TG.String(),
      auth: TG.Object({
        apiKey: TG.String(),
        signature: TG.String(),
        userId: TG.String(),
        nonce: TG.String(),
      }),
    }),
    wsPublic: TG.Object({
      gatewayUrl: TG.String(),
      auths: TG.Array(TG.Object({
        apiKey: TG.String(),
        signature: TG.String(),
        userId: TG.String(),
        nonce: TG.String(),
      })),
    }),
    ProductId: TG.Int(),
    AccountProviderId: TG.Int(),
    TicketStep: TG.Int(),
    FindTicketPeriod: TG.Int(),
    MinTicketNumber: TG.Int(),
  }),
});
console.log(configTG.toString());
type Config = TG.TypeGuard.TValue<typeof configTG>
let parseConfig = (): Config => {
  try {
    let config = yaml.parse(fs.readFileSync(blobpath, 'utf8'));
    configTG.asyncGuard(config)(
      target => {},
      stackTrace => {throw stackTrace}
    )
    return config
  } catch (err) {
    console.error(err.guard.path());
    throw new Error(`The config is invalid.`);
  }
};
let config: () => Config & {
  httpPath: (relPath: T.String) => T.String;
};
config = () => {
  let conf = parseConfig() as Config & {
    httpPath: (relPath: T.String) => T.String;
  };
  conf.httpPath = relPath => `${conf.httpBasePath}${relPath}`;
  return conf;
};
let updateConfig = (partialConfig: T.Object.DeepPartial<Config>): Config => {
  let config = parseConfig();
  deepMerge(config, partialConfig);
  fs.writeFileSync(blobpath, yaml.stringify(config));
  return config;
};

let deepMerge = (a: T.Any, b: T.Any, f: (a: T.Any, b: T.Any) => [b: T.Any][0] = (a, b) => b): [a: T.Any][0] => {
  ;(function merge(a, b): T.Any {
    if (typeof a === 'object' && typeof b === 'object') {
      for (let k in b) {
        if (k in a) {
          let ak = a[k], bk = b[k];
          a[k] = merge(ak, bk);
        } else {
          a[k] = b[k];
        }
      }
      return a;
    }
    return f(a, b);
  })(a, b);
  return a;
}

function test() {
  let a = {
    w: 2,
    s: {
      r: 12,
      c: 88,
      e: {
        lol: 's'
      }
    }
  };
  let b = {
    r: 44,
    s: {
      r: 50,
      d: 100,
      f: {
        a: 123,
      }
    }
  };
  console.log(deepMerge(a, b, (a, b) => a + b));
}

export {
  parseConfig,
  config,
  updateConfig,
}