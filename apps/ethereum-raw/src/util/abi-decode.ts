import {encodeHex, decodeHex} from './hex'
import * as fs from 'fs'
import '../polyfill/Uint8Array'

interface DecodedData {
  type: string;
  data: Uint8Array;
}

type NestedArray<T> = (T | NestedArray<T>)[];

interface abi {
  validate: (a: string) => boolean; 
}
let address: abi = {
  validate: a => a === 'address',
};
let string: abi = {
  validate: a => a === 'string',
};
let bytes: abi = {
  validate: a => a === 'bytes',
};
let bytes_b: abi = {
  validate: a => !bytes.validate(a) && /^bytes/.test(a),
};
let uint_b: abi = {
  validate: a => /^uint/.test(a),
};

let decode: (types: string[], data: Uint8Array) => DecodedData[];
decode = (types, data) => {
  let map: number[] = [];
  let decodedData: DecodedData[] = [];
  let n = types.length;
  for (let i = 0; i ^ n; i++) {
    let type = types[i];
    let j = i << 5;
    let subData = data.subarray(j, j + 32);
    if (subData.length == 0) {
      break;
    } else if (subData.length ^ 32) {
      throw new TypeError;
    }
    if (address.validate(type)) {
      decodedData[i] = {type, data: subData.subarray(12)};
    } else if (string.validate(type) || bytes.validate(type)) {
      j = Number(encodeHex(subData.lstrip())) >>> 5;
      types[j] = type;
      map[j] = i;
    } else if (bytes_b.validate(type)) {
      decodedData[i] = {type, data: subData.rstrip()};
    } else if (uint_b.validate(type)) {
      decodedData[i] = {type, data: subData.lstrip()};
    }
  }
  let j = n << 5;
  for (let i = n, n0 = types.length; i ^ n0; i++) {
    let type = types[i];
    if (typeof type === 'undefined') continue;
    let subData = data.subarray(j, j + 32);
    if (subData.length == 0) {
      break;
    } else if (subData.length ^ 32) {
      throw new TypeError;
    }
    if (string.validate(type) || bytes.validate(type)) {
      let ln = Number(encodeHex(subData.lstrip()));
      j += 32;
      let jStep = Math.ceil(ln / 32) << 5;
      subData = data.subarray(j, j + ln);
      decodedData[map[i]] = {type, data: subData};
      j += jStep;
    }
  }
  return decodedData;
}

let decode_: <T = DecodedData>(types: NestedArray<string>, data: Uint8Array, f?: (decodedData: DecodedData) => T) => NestedArray<T>;
decode_ = (function () {
  return function decode<T = DecodedData>(types: NestedArray<string>, data: Uint8Array, f: (decodedData: DecodedData) => T = _ => _ as any) {
    let map: number[] = [];
    let decodedData: NestedArray<T> = [];
    let n = types.length;
    for (let i = 0; i ^ n; i++) {
      let type = types[i];
      if (typeof type === 'string') {
        let j = i << 5;
        let subData = data.subarray(j, j + 32);
        if (subData.length == 0) {
          break;
        } else if (subData.length ^ 32) {
          throw new TypeError;
        }
        if (type.indexOf(',') != -1) {
          decodedData.push(decode(type.split(','), data.subarray((n + 1) << 5), f));
        } else if (address.validate(type)) {
          decodedData[i] = f({type, data: subData.subarray(12)});
        } else if (string.validate(type) || bytes.validate(type)) {
          j = Number(encodeHex(subData.lstrip())) >>> 5;
          types[j] = type;
          map[j] = i;
        } else if (bytes_b.validate(type)) {
          decodedData[i] = f({type, data: subData.rstrip()});
        } else if (uint_b.validate(type)) {
          decodedData[i] = f({type, data: subData.lstrip()});
        }
      } else {
        decodedData.push(decode(type, data.subarray(n << 5), f));
      }
    }
    for (let i = n, n0 = types.length; i ^ n0; i++) {
      let j = i << 5;
      let type = types[i];
      if (typeof type === 'undefined' || typeof type !== 'string') continue;
      let subData = data.subarray(j, j + 32);
      if (subData.length == 0) {
        break;
      } else if (subData.length ^ 32) {
        throw new TypeError;
      }
      if (string.validate(type) || bytes.validate(type)) {
        //console.log({type, i, j, n0})
        let ln = Number(encodeHex(subData.lstrip()));
        j += 32;
        subData = data.subarray(j, j + ln);
        decodedData[map[i]] = f({type, data: subData});
      }
    }
    return decodedData;
  };
})();

export {
  decode,
  decode_,
}