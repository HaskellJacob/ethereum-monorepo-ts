let ethers = require('ethers');

let provider = new ethers.providers.JsonRpcProvider('https://mainnet.infura.io/v3/8ee95d0ecdcc4a7e895017e1dff9a781');
/*
provider.getTransaction('0xd7e9e4a138a5b6d217e3acae046840acfb257cd9196c798a515e8ac9378a3794')
  .then(resp => console.log(resp.nonce))
*/

provider.getTransactionCount('0x2652d18675cAD0177f5dD04fDbF2AFD1f61a8615')
  .then(a => console.log({a, b: Number(a).toString(16)}));
