let nacl = require('tweetnacl');
let sealedbox = require('tweetnacl-sealedbox-js');
let {seal, open} = sealedbox;
open = (open => (ciphertext, secretKey, publicKey = nacl.box.keyPair.fromSecretKey(secretKey).publicKey) => (
  open(ciphertext, publicKey, secretKey)
))(open);
sealedbox = Object.assign(seal, {open});
let extend = nacl => {
  nacl.box.seal = sealedbox;
  nacl.sealedbox = sealedbox;
  return nacl;
};
module.exports = extend;