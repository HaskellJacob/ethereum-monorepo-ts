import * as ethers from 'ethers'
import {getContractAddress} from '@ethersproject/address'
import * as config from '@local/config/common'
import {ERC20Whitelistable} from '@solidity/bytecode/ERC20Whitelistable'
import {ERC20WhitelistableAbi} from '@solidity/bytecode/abi/ERC20WhitelistableAbi'
import {Proxy} from '@solidity/bytecode/Proxy'
import {ProxyAbi} from '@solidity/bytecode/abi/Proxy'
import * as fs from 'fs'

let addressProxy = '0x9Ff29514b746bd3b0A81c2D58Fe21F8b28a9418d';
let addressContract = '0xCFA3581142F13904378227FfEc5ae8E375b73Da6';
let ERC20Whitelistable_ = (signer: ethers.Wallet) => new ethers.Contract(addressContract, ERC20WhitelistableAbi(), signer) as ERC20Whitelistable;
let Proxy_ = (signer: ethers.Wallet) => new ethers.Contract(addressProxy, ProxyAbi(), signer) as Proxy;
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);
let signer = new ethers.Wallet(config.privateKeyDeployer, jsonRpcProvider);
// abi.encode = abiCoder.encode and abi.encodePacked = ethers.utils.concat
let abiCoder = new ethers.utils.AbiCoder();

interface MetaTransaction {
  nonce: number;
  sender: string;
  functionSignature: string;
}
let sign: (privateKeySigner: string, metaTx: MetaTransaction, chainId: number, addressContract: string) => {
  validSig: ethers.Signature;
  vrsSig: string;
  addressRecoveredSigner: string;
};
sign = (privateKeySigner, metaTx, chainId, addressContract) => {
  let signingKey = new ethers.utils.SigningKey(`0x${privateKeySigner}`);
  let META_TRANSACTION_TYPEHASH = ethers.utils.keccak256(
    Buffer.from("MetaTransaction(uint256 nonce,address sender,bytes functionSignature)")
  );
  let DOMAIN_TYPEHASH = ethers.utils.keccak256(
    Buffer.from("Domain(address verifyingContract,bytes32 chainId)")
  );
  let abiDomainSeparator = abiCoder.encode(
    ['bytes32', 'address', 'bytes32'],
    [
      DOMAIN_TYPEHASH,
      addressContract,
      ethers.utils.hexZeroPad(`0x${Number(chainId).toString(16)}`, 32),
    ]
  );
  let domainSeparator = ethers.utils.keccak256(ethers.utils.arrayify(abiDomainSeparator));
  console.log({abiDomainSeparator, domainSeparator})
  let hashMetaTransaction = (metaTx: MetaTransaction) => {
    let abiMetaTx = abiCoder.encode(
      ['bytes32', 'uint256', 'address', 'bytes32'],
      [
        META_TRANSACTION_TYPEHASH,
        metaTx.nonce.toString(16),
        metaTx.sender,
        ethers.utils.keccak256(ethers.utils.arrayify(metaTx.functionSignature)),
      ]
    );
    let digestMetaTx = ethers.utils.keccak256(ethers.utils.arrayify(abiMetaTx));
    return digestMetaTx;
  }
  let hashWithDomainSeparator = (messageHash: string) => (
    ethers.utils.keccak256(ethers.utils.concat([
      Buffer.from("\x19\x01"),
      domainSeparator,
      messageHash,
    ]))
  );
  let digestMetaTx = hashMetaTransaction(metaTx);
  let digest = hashWithDomainSeparator(digestMetaTx);
  console.log({digest})
  let validSig = signingKey.signDigest(digest);
  let vrsSig = ethers.utils.joinSignature(validSig);
  let addressRecoveredSigner = ethers.utils.recoverAddress(digest, validSig);

  let resp = {
    validSig,
    vrsSig,
    addressRecoveredSigner,
  };
  console.log(resp);
  return resp;
};

let signVRS = (privateKeySigner: string, chainId: number, metaTx: MetaTransaction) => (
  sign(privateKeySigner, metaTx, chainId, addressContract).validSig
);

let methods = {
  executeMetaTransaction: () => {
    let functionSelector = ethers.utils.keccak256(
      Buffer.from('whitelist(address)', 'utf8')
    )
      .slice(0, 10);
    let functionSignature = ethers.utils.hexlify(ethers.utils.concat([
      functionSelector,
      abiCoder.encode(
        ['address'],
        ['0x335E85277255D14f8742af46eF0955DeC5071d36']
      )
    ]));
    Promise.all([
      ERC20Whitelistable_(signer).getNonce().then(_ => _.toNumber()),
      ERC20Whitelistable_(signer).getChainId().then(_ => _.toNumber()),
    ])
      .then(([nonce, chainId]) => {
        let metaTx = {
          nonce,
          sender: signer.address,
          functionSignature,
        };
        let privateKeySigner = config.WhitelistableMinimal.privateKeySigner;
        let {v, r, s} = signVRS(privateKeySigner, chainId, metaTx);
        return (
          ERC20Whitelistable_(signer).executeMetaTransaction(metaTx.functionSignature, v, r, s, {gasLimit: 15e4})
            .then(console.log, console.error)
        );
      });
  },
  isWhitelisted: () => {
    let target = '0x0490cb080aFbC798C0882B65e3cAF02C73f82B26';
    ERC20Whitelistable_(signer).isWhitelisted(target)
      .then(console.log, console.error);
  },
  whitelist: () => {
    let target = '0x0490cb080aFbC798C0882B65e3cAF02C73f82B26';
    ERC20Whitelistable_(signer).whitelist(target, {gasLimit: 1e5})
      .then(console.log, console.error);
  },
  dewhitelist: () => {
    let target = '0x0490cb080aFbC798C0882B65e3cAF02C73f82B26';
    ERC20Whitelistable_(signer).dewhitelist(target, {gasLimit: 1e5})
      .then(console.log, console.error);
  },
  transfer: () => {
    let target = '0x335E85277255D14f8742af46eF0955DeC5071d36';
    let value = 4;
    ERC20Whitelistable_(signer).decimals()
      .then(decimals => ethers.BigNumber.from(value).mul(ethers.BigNumber.from(10).pow(decimals)))
      .then(value => ERC20Whitelistable_(signer).transfer(target, value, {gasLimit: 1e5}))
      .then(console.log, console.error);
  },
  getNonce: () => {
    ERC20Whitelistable_(signer).getNonce()
      .then(console.log, console.error);
  },
  hashMetaTransaction: () => {
    let metaTx = {
      nonce: 1,
      sender: signer.address,
      functionSignature: '0x9b19251a0000000000000000000000000490cb080afbc798c0882b65e3caf02c73f82b26'
    };
    ERC20Whitelistable_(signer).hashMetaTransaction(metaTx)
      .then(digestMetaTx => (
        console.log({digestMetaTx}),
        ERC20Whitelistable_(signer).hashWithDomainSeparator(digestMetaTx)
      ))
      .then(console.log, console.error);
  },
  META_TRANSACTION_TYPEHASH: () => {
    ERC20Whitelistable_(signer).META_TRANSACTION_TYPEHASH()
      .then(console.log, console.error);
  },
  DOMAIN_TYPEHASH: () => {
    ERC20Whitelistable_(signer).DOMAIN_TYPEHASH()
      .then(console.log, console.error);
  },
  getChainId: () => {
    ERC20Whitelistable_(signer).getChainId()
      .then(console.log, console.error);
  },
  domainSeparator: () => {
    ERC20Whitelistable_(signer).domainSeparator()
      .then(console.log, console.error);
  },
  deploy: () => {
    Proxy_(signer).deploy(Buffer.from(fs.readFileSync('solidity/bytecode/bin/Proxy.bin').toString(), 'hex'), {gasLimit: 1e6, value: `${3e15}`})
      .then(console.log, console.error);
  },
  transferETH: () => {
    signer.sendTransaction({
      to: addressProxy,
      value: ethers.utils.parseEther('0.5'),
      gasLimit: 1e5
    })
      .then(console.log, console.error);
  },
  getContractAddress: () => {
    Promise.all([
      Proxy_(signer).addressFrom('0x335e85277255d14f8742af46ef0955dec5071d36', 10),
      getContractAddress({
        from: '0x335e85277255d14f8742af46ef0955dec5071d36',
        nonce: 10,
      })
    ])
      .then(([addr0, addr1]) => {
        console.log({addr0, addr1})
      });
  }
};

methods['getContractAddress']();