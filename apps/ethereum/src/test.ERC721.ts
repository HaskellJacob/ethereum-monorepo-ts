import * as ethers from 'ethers'
import * as config from '@local/config/common'
import {SimpleERC721} from '@solidity/erc721/SimpleERC721'
import {SimpleERC721Abi} from '@solidity/erc721/abi/SimpleERC721Abi'

let simpleERC721 = (signer: ethers.Wallet) => new ethers.Contract(config.ERC721.addressSimpleERC721, SimpleERC721Abi(), signer) as SimpleERC721;
let jsonRpcProvider = new ethers.providers.JsonRpcProvider(config.jsonRpcProviderUrl);
let signer = new ethers.Wallet(config.privateKeyDeployer, jsonRpcProvider);

let sign: (addressERC721: string, privateKeySigner: string, addressTo: string, tokenId: number, supply: number) => {
  validSig: ethers.Signature;
  vrsSig: string;
  addressRecoveredSigner: string;
};
sign = (addressERC1155, privateKeySigner, addressTo, tokenId, supply) => {
  let signingKey = new ethers.utils.SigningKey(`0x${privateKeySigner}`);
  let digest = ethers.utils.arrayify(
    ethers.utils.keccak256(ethers.utils.concat([
        addressERC1155,
        addressTo,
        ethers.utils.hexZeroPad(`0x${Number(tokenId).toString(16)}`, 32),
        ethers.utils.hexZeroPad(`0x${Number(supply).toString(16)}`, 32),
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

let signVrs = (addressTo: string, tokenId: number, supply: number) => (
  sign(config.ERC721.addressSimpleERC721, config.privateKeyDeployer, addressTo, tokenId, supply).validSig
);

let methods = {
  mint: () => {
    let addressTo = '0x0490cb080aFbC798C0882B65e3cAF02C73f82B26';
    let tokenId = 5;
    let supply = 100;
    let uri = 'Qmb2T2EA1St88o4zRU33qc11NnLbvAfPf82CpxuFJjnKr4/metadata-5.json';
    let {v, r, s} = signVrs(addressTo, tokenId, supply);
    simpleERC721(signer).strictMint(addressTo, tokenId, supply, v, r, s, uri, {gasPrice: 1e7})
      .then(console.log, console.error);
  },
  tokenURI: () => {
    simpleERC721(signer).tokenURI(4)
      .then(console.log, console.error);
  },
};

methods['mint']();