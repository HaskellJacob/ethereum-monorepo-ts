import {overheadLength, seal, open} from './util'

import * as nacl from 'tweetnacl'

declare module 'tweetnacl' {
  interface extension {
    sealedbox: sealedbox & {
      readonly overheadLength: number;
    };
  }

  interface box {
    seal: sealedbox & {
      readonly overheadLength: number;
    };
  }

  namespace sealedbox {
    interface seal {
      (plaintext: Uint8Array, publicKey: Uint8Array): [ciphertext: Uint8Array][0];
    }
    interface open {
      (ciphertext: Uint8Array, secretKey: Uint8Array, publicKey?: Uint8Array): [plaintext: Uint8Array | null][0];
    }
  }
  interface sealedbox extends sealedbox.seal {
    open: sealedbox.open;
  }
}

let extend: nacl.extend;
extend = nacl => {
  nacl.box.seal = nacl.sealedbox = Object.assign(seal, {
    open,
    overheadLength,
  });
  return nacl;
}
export = extend;