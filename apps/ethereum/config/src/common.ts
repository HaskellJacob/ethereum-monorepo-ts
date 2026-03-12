let jsonRpcProviderUrl = 'http://127.0.0.1:7545';
//jsonRpcProviderUrl = 'https://goerli.infura.io/v3/8ee95d0ecdcc4a7e895017e1dff9a781'
//jsonRpcProviderUrl = 'https://mainnet.infura.io/v3/8ee95d0ecdcc4a7e895017e1dff9a781'
let privateKeyDeployer = '';
let ERC1155 = {
  addressRaribleUserToken: '0xe6DA795249A7dE8082e3D789fDB1620169A411A3',
  privateKeySigner: privateKeyDeployer,
};
let ERC721 = {
  addressSimpleERC721: '0x4B8217aA5205f84D04DA0BF824D79e2a15221622'
};
let ZeroExToken = {
  addressZeroEx: '0x7Fba0fFb8024744204D1edA9a62Dd0c5AD3A31d9'  
};
let WhitelistableMinimal = {
  privateKeySender: '',
  privateKeySigner: '',
};

export {
  jsonRpcProviderUrl,
  privateKeyDeployer,
  ERC1155,
  ERC721,
  ZeroExToken,
  WhitelistableMinimal
}