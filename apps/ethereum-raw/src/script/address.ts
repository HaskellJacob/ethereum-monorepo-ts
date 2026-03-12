import * as ethers from 'ethers'
import * as hex from '../util/hex'
import * as addr from '../util/address'

let address = hex.decode('0x7cc328669352c529da921c95c729dec1ae3b0242');

getChecksumAddress0();
getChecksumAddress1();

function getChecksumAddress0() {
  let checksumAddress = ethers.utils.getAddress(hex.encode(address));
  console.log({
    address: hex.encode(address),
    checksumAddress,
    isValid: ethers.utils.isAddress(checksumAddress),
  })
}

function getChecksumAddress1() {
  let checksumAddress = addr.encodeAsChecksum(address);
  console.log({
    address: hex.encode(address),
    checksumAddress,
    sssssssssssss: ethers.utils.isAddress(''),
  })
}