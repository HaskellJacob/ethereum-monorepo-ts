import * as nacl from 'tweetnacl';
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
declare let extend: nacl.extend;
export = extend;
