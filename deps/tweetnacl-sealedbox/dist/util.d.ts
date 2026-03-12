import 'js-polyfill';
declare let overheadLength: number;
declare let genNonce: (ephemeralPublicKey: Uint8Array, recipientPublicKey: Uint8Array) => [nonce: Uint8Array][0];
declare let seal: (message: Uint8Array, recipientPublicKey: Uint8Array) => [ciphertext: Uint8Array][0];
declare let open: (ciphertext: Uint8Array, recipientSecretKey: Uint8Array, recipientPublicKey?: Uint8Array) => [message: Uint8Array | null][0];
export { overheadLength, genNonce, seal, open, };
