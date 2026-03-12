import * as ethers from 'ethers'
import {randomBytes} from 'crypto'
import * as hex from '../util/hex'
import * as fs from 'fs'
import {keccak256, bytes} from '../util/abi'

interface Creds {
  "ethereumKeystorePassword": string;
  "addressEthProvider": string;
  "privateKeyEthProvider": string;
}

let creds = JSON.parse(fs.readFileSync('credentials/global.json', 'utf8')) as Creds;
let password = creds.ethereumKeystorePassword;
let blobpathEthereumKeystore = 'credentials/ethereum-keystore.json';

let privateKey = hex.decode(hex.encode(randomBytes(32)));
//privateKey = keccak256(bytes('lol.com-123'));
privateKey = hex.decode(creds.privateKeyEthProvider);

let wallet = new ethers.Wallet(privateKey);
console.log({
  privateKey: hex.encode(privateKey),
  address: wallet.address,
})

decrypt();

function encrypt() {
  wallet.encrypt(password, console.log)
    .then(_ => JSON.parse(_))
    .then(keystore => {
      console.log(keystore);
      fs.writeFileSync(blobpathEthereumKeystore, JSON.stringify(keystore, null, 2));
    })
}

function decrypt() {
  let wallet = ethers.Wallet.fromEncryptedJsonSync(fs.readFileSync(blobpathEthereumKeystore, 'utf8'), password);
  console.log({
    privateKey: hex.encode(privateKey),
    privateKey0: wallet.privateKey,
    address: wallet.address,
  })
}