import {toUtf8Bytes, UnicodeNormalizationForm} from '@ethersproject/strings'
import * as hex from '../util/hex'
import * as utf8 from '../util/utf8'
import {Buffer} from 'buffer'

let str = 'yo-11-men';
let bytes0 = toUtf8Bytes(str, UnicodeNormalizationForm.NFKD);
let bytes1 = hex.decode(hex.encode(Buffer.from(str)));
let bytes2 = utf8.decode(str);
let bytes3 = utf8.decodeUtf8_easy(str);
let bytes4 = utf8.decode_google(str);
let encoded = utf8.encode(bytes4);

console.log({
  bytes0: hex.encode(bytes0),
  bytes1: hex.encode(bytes1),
  bytes2: hex.encode(bytes2),
  bytes3: hex.encode(bytes3),
  bytes4: hex.encode(bytes4),
  encoded,
})