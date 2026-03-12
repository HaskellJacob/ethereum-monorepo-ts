import * as ethers from 'ethers'
import * as config from '@local/config/common'
import {RaribleUserToken} from '@solidity/erc1155/RaribleUserToken'
import {RaribleUserTokenAbi} from '@solidity/erc1155/abi/RaribleUserTokenAbi'

let raribleUserToken = (signer: ethers.Wallet) => new ethers.Contract(config.ERC1155.addressRaribleUserToken, RaribleUserTokenAbi(), signer) as RaribleUserToken;
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);
let signer = new ethers.Wallet(config.ERC1155.privateKeySigner, jsonRpcProvider);

let sign: (addressERC1155: string, privateKeySigner: string, tokenId: number) => {
  validSig: ethers.Signature;
  vrsSig: string;
  addressRecoveredSigner: string;
};
sign = (addressERC1155, privateKeySigner, tokenId) => {
  let signingKey = new ethers.utils.SigningKey(`0x${privateKeySigner}`);
  let digest = ethers.utils.arrayify(
    ethers.utils.keccak256(ethers.utils.concat([
        addressERC1155,
        ethers.utils.hexZeroPad(`0x${Number(tokenId).toString(16)}`, 32)
    ]))
  );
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

let signVrs = (tokenId: number) => (
  sign(config.ERC1155.addressRaribleUserToken, config.ERC1155.privateKeySigner, tokenId).validSig
);

let methods = {
  mint: () => {
    let tokenId = 4;
    let supply = 100;
    let uri = '4.json';
    let {v, r, s} = signVrs(tokenId);
    raribleUserToken(signer).mint(tokenId, v, r, s, [], supply, uri)
      .then(console.log, console.error);
  },
};

methods['mint']();