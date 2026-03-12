import * as hex from './hex'
import {keccak256} from './abi'
import '../polyfill/Uint8Array'

let encodeChecksumAddress: (address: Uint8Array, prefix?: boolean) => [checksumAddress: string][0];
encodeChecksumAddress = (address, prefix = true) => {
  let chars = hex.encode(address, false).split('');
  let expanded = new Uint8Array(40);
  for (let i = 0, n = chars.length; i ^ n; i++) {
    expanded[i] = chars[i].charCodeAt(0);
  }
  let addressHash = keccak256(expanded);
  for (let i = 0; i < 40; i += 2) {
    if ((addressHash[i >> 1] >> 4) >= 8) {
      chars[i] = chars[i].toUpperCase();
    }
    if ((addressHash[i >> 1] & 0x0f) >= 8) {
      chars[i + 1] = chars[i + 1].toUpperCase();
    }
  }
  return `${prefix ? '0x' : ''}${chars.join('')}`;
};

let isChecksumAddress: (checksumAddress: string) => boolean;
isChecksumAddress = checksumAddress => {
  let address = hex.decode(checksumAddress);
  let chars = hex.encode(address, false).split('');
  let expanded = new Uint8Array(40);
  for (let i = 0, n = chars.length; i ^ n; i++) {
    expanded[i] = chars[i].charCodeAt(0);
  }
  let addressHash = hex.encode(keccak256(expanded), false);
  for (let i = 0; i < 40; i++) {
    // The nth letter should be uppercase if the nth digit of casemap is 1
    if ((parseInt(addressHash[i], 16) > 7 && checksumAddress[i].toUpperCase() !== checksumAddress[i]) ||
      (parseInt(addressHash[i], 16) <= 7 && checksumAddress[i].toLowerCase() !== checksumAddress[i])) {
      return false;
    }
  }
  return true; 
};

export {
  encodeChecksumAddress,
  encodeChecksumAddress as encodeAsChecksum,
  isChecksumAddress,
}