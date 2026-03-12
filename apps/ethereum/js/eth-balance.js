let ethers = require('ethers');
let fs = require('fs');
let BN = require('bignumber.js').default;
let {IZeroExAbi} = require('@solidity/zeroex-token/abi/IZeroExAbi');

let decimals = 18;
let jsonRpcProviderUrl = 'https://mainnet.infura.io/v3/8ee95d0ecdcc4a7e895017e1dff9a781';
let privateKeySigner = '';

let zeroEx = signer => new ethers.Contract(addressToken, IZeroExAbi(), signer);
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(jsonRpcProviderUrl);
let signer = new ethers.Wallet(privateKeySigner, jsonRpcProvider);

let runMethod = () => (
  methods['balanceOf']()
)
let methods = {
  WHITELISTED_ROLE: () => {
    zeroEx(signer).WHITELISTED_ROLE()
      .then(console.log, console.error);
  },
  balanceOf: () => {
    jsonRpcProvider.getBalance('0x7cc328669352c529da921c95c729dec1ae3b0242')
      .then(_ => new BN(_.toString()))
      .then(balance => balance.div(new BN(10).pow(decimals)))
      .then(_ => _.toString(10))
      .then(console.log, console.error);
  },
  transfer: () => {
    let addressTo = '0x460bdc626ddf20A8B6243D95c1132478b4E77837';
    zeroEx(signer).decimals()
      .then(decimals => ethers.BigNumber.from(10).pow(decimals))
      .then(base => (
        zeroEx(signer).transfer(addressTo, base.mul(123))
      ))
      .then(console.log, console.error);
  },
  grantRole: () => {
    let getRole = () => zeroEx(signer).WHITELISTED_ROLE();
    let addressTarget = '0x460bdc626ddf20A8B6243D95c1132478b4E77837';
    getRole()
      .then(role => (
        zeroEx(signer).grantRole(role, addressTarget)
      ))
      .then(console.log, console.error);
  },
};
//runMethod();

let getBalance = address => (
  jsonRpcProvider.getBalance(address)
    .then(_ => new BN(_.toString()))
    .then(balance => balance.div(new BN(10).pow(decimals)))
    .then(_ => _.toString(10))
);

let json = JSON.parse(fs.readFileSync('js/keys/eth-keys.json', 'utf8'));

let promise = Promise.resolve();
json.forEach(({accountId, depositKeys, depositTxs}) => {
  depositKeys.forEach((depositKey, i) => {
    promise = promise.then(() => (
      getBalance(depositKey)
        .then(balance => {
          console.log({accountId, depositKey, balance});
          depositKeys[i] = {depositKey, balance};
        })
    ));
    promise.then(() => new Promise(r => setTimeout(r, 1e1)));
  });
  depositTxs.forEach(({tx, depositKey}, i) => {
    promise = promise.then(() => (
      getBalance(depositKey)
        .then(balance => {
          console.log({accountId, depositKey, balance});
          depositTxs[i] = {tx, depositKey, balance};
        })
    ));
    promise.then(() => new Promise(r => setTimeout(r, 1e1)));
  });
});
promise = promise.then(() => {
  fs.writeFileSync('js/keys/eth-keys-balance.json', JSON.stringify(json, null, 2));
});
promise = promise.catch(console.error);