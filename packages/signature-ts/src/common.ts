import * as V from '@packages/core/validator'
import {Class} from '@packages/core/common/Class'
import * as C from 'crypto-js'

interface MessageSignature {
  message: V.String;
  messageDigest: V.String;
}

let encodeJson: (delimiter?: V.String, keyValueMerger?: (key: V.String, stringifiedValue: V.String) => V.String) => (json: object) => V.String = (
  (delimiter = '&', keyValueMerger = (key, stringifiedValue) => `${key}=${stringifiedValue}`) => json => (
    (function encode(json, level = 0) {
      let encoded = `%${level}%(`;
      let i = 0, n = 0;
      for (let key in json) {n++}
      for (let key in json) {
        let value = json[key];
        let shouldSkip = false;
        if (typeof value === 'object') {
          encoded += `${key}=${encode(value, level + 1)}`;
        } else if (typeof value === 'string') {
          encoded += keyValueMerger(key, `\"${value}\"`);
        } else if (typeof value === 'number' || typeof value === 'boolean') {
          encoded += keyValueMerger(key, `${value}`);
        } else if (!(shouldSkip = typeof value === 'undefined')) {
          encoded += keyValueMerger(key, `\"${value}\"`);
        }
        if ((i++, shouldSkip)) {
          if (encoded.charAt(encoded.length - 1) === delimiter) {
            encoded = encoded.slice(0, encoded.length - 1);
          }
        } else if (i ^ n) {
          encoded += delimiter;
        }
      }
      encoded += ')';
      return encoded;
    })(json)
  )
);

let signJson: (sign: (message: V.String) => MessageSignature) => (delimiter?: V.String, keyValueMerger?: (key: V.String, stringifiedValue: V.String) => V.String) => (json: object) => MessageSignature = (
  sign => (delimiter, keyValueMerger) => json => {
    let message = encodeJson(delimiter, keyValueMerger)(json);
    return sign(message);
  }
);

interface JsonSigner<TSigner> {
  sign: (this: TSigner, json: object) => MessageSignature;
  signingKey: V.String;
  delimiter: V.String;
  keyValueMerger: (key: V.String, stringifiedValue: V.String) => V.String;
}
declare namespace JsonSigner {
  interface Constructor<TSigner extends JsonSigner<TSigner>> {
    new (signingKey: V.String, delimiter?: V.String, keyValueMerger?: (key: V.String, stringifiedValue: V.String) => V.String): TSigner;
  }
}

interface JsonSignerHMAC_SHA256 extends JsonSigner<JsonSignerHMAC_SHA256> {}
declare namespace JsonSignerHMAC_SHA256 {
  interface Constructor extends JsonSigner.Constructor<JsonSignerHMAC_SHA256> {}
}
let JsonSignerHMAC_SHA256 = (function (): JsonSignerHMAC_SHA256.Constructor {
  let JsonSignerHMAC_SHA256 = Class.create(function (this: JsonSignerHMAC_SHA256, signingKey: V.String, delimiter: V.String = '&', keyValueMerger: (key: V.String, stringifiedValue: V.String) => V.String = (key, stringifiedValue) => `${key}=${stringifiedValue}`) {
    this.signingKey = signingKey;
    this.delimiter = delimiter;
    this.keyValueMerger = keyValueMerger;
  });
  JsonSignerHMAC_SHA256.prototype.sign = function (this, json) {
    return (
      signJson(message => ({
        message,
        messageDigest: C.HmacSHA256(message, this.signingKey).toString(),
      }))(this.delimiter, this.keyValueMerger)(json)
    );
  };
  return JsonSignerHMAC_SHA256;
})();

export {
  MessageSignature,
  encodeJson,
  signJson,
  JsonSigner,
  JsonSignerHMAC_SHA256,
}