import * as nacl from 'tweetnacl'
import extend from 'tweetnacl-sealedbox'
import {Hex} from '@jacob-haskell-curry/ethereum/Hex'
import {randomBytes} from 'crypto'
extend(nacl);

let decodeUtf8: (utf8: string) => Uint8Array;
decodeUtf8 = utf8 => (
  Hex.decode(Hex.encode(Buffer.from(utf8, 'utf8')))
);

let encodeUtf8: (byteArray: Uint8Array) => [utf8: string][0];
encodeUtf8 = byteArray => (
  Buffer.from(byteArray).toString('utf8')
);

let randomByteArray: (numBytes: number) => Uint8Array;
randomByteArray = numBytes => (
  Hex.decode(Hex.encode(randomBytes(numBytes)))
);

secretbox();

function secretboxParams() {
  let nonce0 = randomByteArray(nacl.secretbox.nonceLength);
  let nonce1 = randomByteArray(nacl.secretbox.nonceLength);
  let secretKey = nacl.randomBytes(nacl.box.secretKeyLength);
  console.log({
    secretKey: Hex.encode(secretKey),
    nonce0: Hex.encode(nonce0),
    nonce1: Hex.encode(nonce1),
  });
}

function secretbox() {
  let utf8Message = 'lol.com';
  let hexSecretKey = '0xdccde7702e727f2a49acb3e46f53f39043eea94bce8b86fd1b0e7945c6fd32e8';
  let hexNonce = '0xea5bcc9944f87ed24414efae83958e014a85a7cc76a945e3';
  
  let message = decodeUtf8(utf8Message);
  let nonce = Hex.decode(new Hex(hexNonce));
  let secretKey = Hex.decode(new Hex(hexSecretKey));
  
  let ciphertext = nacl.secretbox(message, nonce, secretKey);

  let plaintext = nacl.secretbox.open(ciphertext, nonce, secretKey);

  if (!plaintext)
    throw new Error(`The ciphertext {ciphertext1}="${ciphertext}" cannot be decrypted by tweetnacl.`);

  console.log({
    message: utf8Message,
    plaintext: encodeUtf8(plaintext),
  });
}

function boxParams() {
  let nonce0 = randomByteArray(nacl.box.nonceLength);
  let nonce1 = randomByteArray(nacl.box.nonceLength);
  let seedSender = randomByteArray(nacl.box.secretKeyLength);
  let seedReceiver = randomByteArray(nacl.box.secretKeyLength);
  console.log({
    seedSender: Hex.encode(seedSender),
    seedReceiver: Hex.encode(seedReceiver),
    nonce0: Hex.encode(nonce0),
    nonce1: Hex.encode(nonce1),
  });
}

function box() {
  let utf8Message = 'lol.com';
  let hexSeedSender = '0xfdf94bfb37e3ae0369cb691e8ff7b609beec50be693be19bb2649ea7a4a97168';
  let hexSeedReceiver = '0x1adca91e2ab4b21950a187cfabb016c96ab79a254271051b7613fbeec039c65c';
  let hexNonce0 = '0xa8a7b060d6ac9bb0a7ccc262d496202c8bf081c7705f35ff';
  let hexNonce1 = '9f0344403339aae88f281c07e650639698926f5a4c334356';
  
  let message = decodeUtf8(utf8Message);
  let nonce0 = Hex.decode(new Hex(hexNonce0));
  let nonce1 = Hex.decode(new Hex(hexNonce1));
  let seedSender = Hex.decode(new Hex(hexSeedSender));
  let seedReceiver = Hex.decode(new Hex(hexSeedReceiver));
  let keypairSender = nacl.box.keyPair.fromSecretKey(seedSender);
  let keypairReceiver = nacl.box.keyPair.fromSecretKey(seedReceiver);
  let sharedKeySender = nacl.box.before(keypairReceiver.publicKey, keypairSender.secretKey);
  let sharedKeyReceiver = nacl.box.before(keypairSender.publicKey, keypairReceiver.secretKey);

  let nonce = nonce0;

  let ciphertext0 = nacl.box(message, nonce, keypairReceiver.publicKey, keypairSender.secretKey);
  let ciphertext1 = nacl.box.after(message, nonce, sharedKeySender);
  
  let plaintext0 = nacl.box.open(ciphertext0, nonce, keypairSender.publicKey, keypairReceiver.secretKey);
  let plaintext1 = nacl.box.open.after(ciphertext1, nonce, sharedKeyReceiver);
  
  if (!plaintext0)
    throw new Error(`The ciphertext {ciphertext1}="${ciphertext0}" cannot be decrypted by tweetnacl.`);
  if (!plaintext1)
    throw new Error(`The ciphertext {ciphertext3}="${ciphertext1}" cannot be decrypted by tweetnacl.`);

  console.log({
    message: utf8Message,
    plaintext0: encodeUtf8(plaintext0),
    plaintext1: encodeUtf8(plaintext1),
  });
}
/*
function signParams() {
  sodium
    .then(sodium => {
      let seed = randomByteArray(sodium.crypto_sign_SEEDBYTES);
      console.log({
        seed: hex.encode(seed),
      });
    })
    .catch(console.error);
}

function sign() {
  sodium
    .then(sodium => {
      let utf8Message = 'lol.com';
      let hexSeed = 'd178c8f159e758e6bef35bf504303afdc20f6fa993016db5faad3856fd381aa0';
      let hexNonce0 = '2a359ea9673aa66cd8c1605fada7440cca852f8d658887f5';
      let hexNonce1 = '9f0344403339aae88f281c07e650639698926f5a4c334356';
      
      let message = decodeUtf8(utf8Message);
      let seed = hex.decode(hexSeed);
      let keypair = sodium.crypto_sign_seed_keypair(seed);

      let signature0 = sodium.crypto_sign(message, keypair.privateKey);
      let signature1 = nacl.sign(message, keypair.privateKey);

      let plaintext0 = sodium.crypto_sign_open(signature0, keypair.publicKey);
      let plaintext1 = nacl.sign.open(signature0, keypair.publicKey);
      let plaintext2 = sodium.crypto_sign_open(signature1, keypair.publicKey);
      let plaintext3 = nacl.sign.open(signature1, keypair.publicKey);

      if (!plaintext1)
        throw new Error(`The signature {signature0}="${signature0}" cannot be decrypted by tweetnacl.`);
      if (!plaintext3)
        throw new Error(`The signature {signature1}="${signature1}" cannot be decrypted by tweetnacl.`);

      console.log({
        message: utf8Message,
        plaintext0: encodeUtf8(plaintext0),
        plaintext1: encodeUtf8(plaintext1),
        plaintext2: encodeUtf8(plaintext2),
        plaintext3: encodeUtf8(plaintext3),
      });
    })
    .catch(console.error);
}

function sealedboxParams() {
  sodium
    .then(sodium => {
      let seedReceiver = randomByteArray(sodium.crypto_box_SEEDBYTES);
      console.log({
        seedReceiver: hex.encode(seedReceiver),
      });
    })
    .catch(console.error);
}

function sealedbox() {
  sodium
    .then(sodium => {
      let utf8Message = 'lol.com';
      let hexSeedReceiver = 'd178c8f159e758e6bef35bf504303afdc20f6fa993016db5faad3856fd381aa0';
      
      let message = decodeUtf8(utf8Message);
      let seedReceiver = hex.decode(hexSeedReceiver);
      let keypairReceiver = sodium.crypto_box_seed_keypair(seedReceiver);

      let ciphertext0 = sodium.crypto_box_seal(message, keypairReceiver.publicKey);
      let ciphertext1 = nacl.sealedbox(message, keypairReceiver.publicKey);
      let ciphertext2 = nacl.box.seal(message, keypairReceiver.publicKey);
      
      if (nacl.verify(ciphertext1, ciphertext2)) {
        throw new Error(`The ciphertexts {ciphertext1}="${hex.encode(ciphertext1)}" and {ciphertext2}="${hex.encode(ciphertext2)}" are not identical.`);
      }
      
      let plaintext0 = sodium.crypto_box_seal_open(ciphertext0, keypairReceiver.publicKey, keypairReceiver.privateKey);
      let plaintext1 = nacl.sealedbox.open(ciphertext0, keypairReceiver.privateKey);
      let plaintext2 = nacl.box.seal.open(ciphertext0, keypairReceiver.privateKey);
      let plaintext3 = sodium.crypto_box_seal_open(ciphertext1, keypairReceiver.publicKey, keypairReceiver.privateKey);
      let plaintext4 = nacl.sealedbox.open(ciphertext1, keypairReceiver.privateKey, keypairReceiver.publicKey);
      let plaintext5 = nacl.box.seal.open(ciphertext1, keypairReceiver.privateKey, keypairReceiver.publicKey);

      if (!plaintext1)
        throw new Error(`The ciphertext {ciphertext0}="${hex.encode(ciphertext0)}" cannot be decrypted by tweetnacl.`);
      if (!plaintext2)
        throw new Error(`The ciphertext {ciphertext0}="${hex.encode(ciphertext0)}" cannot be decrypted by tweetnacl.`);
      if (!plaintext4)
        throw new Error(`The ciphertext {ciphertext1}="${hex.encode(ciphertext1)}" cannot be decrypted by tweetnacl.`);
      if (!plaintext5)
        throw new Error(`The ciphertext {ciphertext1}="${hex.encode(ciphertext1)}" cannot be decrypted by tweetnacl.`);

      console.log({
        message: utf8Message,
        plaintext0: encodeUtf8(plaintext0),
        plaintext1: encodeUtf8(plaintext1),
        plaintext2: encodeUtf8(plaintext2),
        plaintext3: encodeUtf8(plaintext3),
      });
    })
    .catch(console.error);
}*/