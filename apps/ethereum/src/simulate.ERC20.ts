import * as ethers from 'ethers'
import * as config from '@local/config/common'
import {IERC20Metadata as IERC20} from '@solidity/openzeppelin/IERC20Metadata'
import {IERC20MetadataAbi as IERC20Abi} from '@solidity/openzeppelin/abi/IERC20MetadataAbi'

let accounts = {
  A: {
    address: '0xaE7cDe36E8808873fdc76B19478acbA53d3f40C6',
    privateKey: '4abb486d8140aa63bc4e96d2892bf1f37e3f5a292579971f3fb657eedfbbab83',
  },
  B: {
    address: '0x460bdc626ddf20A8B6243D95c1132478b4E77837',
    privateKey: '4abb486d8140aa63bc4e96d2892bf1f37e3f5a292579971f3fb657eedfbbab83',
  },
};
let tokens = {
  'ZeroEx': '0x7Fba0fFb8024744204D1edA9a62Dd0c5AD3A31d9'
};
type AccountId = keyof typeof accounts;
type TokenId = keyof typeof tokens;
let getToken = (id: TokenId, signer: ethers.Wallet | ethers.providers.Provider) => (
  new ethers.Contract(tokens[id], IERC20Abi(), signer) as IERC20
);
let getSigner = (id: AccountId) => (
  new ethers.Wallet(accounts[id].privateKey, jsonRpcProvider)
)
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);

let runMethod = () => (
  methods['transfer']()
)
let methods = {
  transfer: () => {
    let accountIdFrom: AccountId = 'A';
    let accountIdTo: AccountId = 'B';
    let amount: number = 123;
    let tokenId: TokenId = 'ZeroEx';
    getToken(tokenId, jsonRpcProvider).decimals()
      .then(decimals => ethers.BigNumber.from(10).pow(decimals))
      .then(amountBase => (
        getToken(tokenId, getSigner(accountIdFrom)).transfer(accounts[accountIdTo].address, amountBase.mul(amount))
      ))
      .then(console.log, console.error);
  },
  balanceOf: () => {
    let accountIds: AccountId[] = [

    ];
    let tokenIds: TokenId[] = [

    ];
    type Balances = Array<{
      tokenId: TokenId;
      balanceInfos: Array<{
        accountId: AccountId;
        balance: number;
        decimals: number;
      }>;
    }>;
    let promiseBalances = Promise.resolve<Balances>([]);
    if (tokenIds.length == 0) {
      for (let tokenId in tokens) {
        tokenIds.push(tokenId as TokenId);
      }
    }
    if (accountIds.length == 0) {
      for (let accountId in accounts) {
        accountIds.push(accountId as AccountId);
      }
    }
    tokenIds.forEach(tokenId => {
      let balanceInfos: Balances[number]['balanceInfos'] = [];
      accountIds.forEach(accountId => {
        promiseBalances = promiseBalances.then(balances => (
          getToken('ZeroEx', jsonRpcProvider).decimals()
            .then(decimals => (
              getToken('ZeroEx', jsonRpcProvider).balanceOf(accounts[accountId].address)
                .then(balance => balance.div(ethers.BigNumber.from(10).pow(decimals)))
                .then(balance => (
                  balanceInfos.push({
                    accountId,
                    balance: balance.toNumber(),
                    decimals,
                  }),
                  balances
                ))
            ))
        ));
      });
      promiseBalances = promiseBalances.then(balances => (
        balances.push({
          tokenId,
          balanceInfos,
        }),
        balances
      ));
    });
    promiseBalances
      .then(_ => JSON.stringify(_, null, 2))
      .then(console.log, console.error);
  },
};
runMethod();