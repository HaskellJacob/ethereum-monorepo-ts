let fs = require('fs');

let json = JSON.parse(fs.readFileSync('js/keys/eth-keys-balance.json', 'utf8'));
let newJson = [];
//let balancesByDepositKey = {};

json.forEach(({accountId, depositKeys, depositTxs}) => {
  let newDepositKeys = [];
  let newDepositTxs = [];
  depositKeys.forEach(({depositKey, balance}, i) => {
    if (Number(balance) > 0) {
      newDepositKeys.push({depositKey, balance});
    }
  });
  depositTxs.forEach(({tx, depositKey, balance}, i) => {
    if (Number(balance) > 0) {
      newDepositTxs.push({tx, depositKey, balance});
    }
  });
  if (newDepositKeys.length > 0 || newDepositTxs.length > 0) {
    newJson.push({accountId, depositKeys: newDepositKeys, depositTxs: newDepositTxs});
  }
});

fs.writeFileSync('js/keys/eth-keys-balance-min.json', JSON.stringify(newJson, null, 2));