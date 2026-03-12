"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhitelistableMinimal = exports.ZeroExToken = exports.ERC721 = exports.ERC1155 = exports.privateKeyDeployer = exports.jsonRpcProviderUrl = void 0;
var jsonRpcProviderUrl = 'http://127.0.0.1:7545';
exports.jsonRpcProviderUrl = jsonRpcProviderUrl;
//jsonRpcProviderUrl = 'https://goerli.infura.io/v3/8ee95d0ecdcc4a7e895017e1dff9a781'
//jsonRpcProviderUrl = 'https://mainnet.infura.io/v3/8ee95d0ecdcc4a7e895017e1dff9a781'
var privateKeyDeployer = '';
exports.privateKeyDeployer = privateKeyDeployer;
var ERC1155 = {
    addressRaribleUserToken: '0xe6DA795249A7dE8082e3D789fDB1620169A411A3',
    privateKeySigner: privateKeyDeployer,
};
exports.ERC1155 = ERC1155;
var ERC721 = {
    addressSimpleERC721: '0x4B8217aA5205f84D04DA0BF824D79e2a15221622'
};
exports.ERC721 = ERC721;
var ZeroExToken = {
    addressZeroEx: '0x7Fba0fFb8024744204D1edA9a62Dd0c5AD3A31d9'
};
exports.ZeroExToken = ZeroExToken;
var WhitelistableMinimal = {
    privateKeySender: '',
    privateKeySigner: '',
};
exports.WhitelistableMinimal = WhitelistableMinimal;
