"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deployments = exports.deployment = void 0;
var deploy_1 = require("@app/this/lib/deploy");
var factory_1 = require("./factory");
var C = require("@app/this/lib/common");
var ethers = require("ethers");
var PolymathRegistry_1 = require("@solidity/polymath-core/abi/PolymathRegistry");
var SecurityTokenRegistry_1 = require("@solidity/polymath-core/abi/SecurityTokenRegistry");
var deployments = C.extend()({
    ERC1155: C.newTuple(function (signer) {
        var gasPrice = "0x".concat(Number("".concat(1e9)).toString(16));
        var name = 'CryptosxNFT';
        var symbol = 'CRYP';
        var contractURI = 'contractURI';
        var tokenURIPrefix = 'ipfs://';
        var txSigner = '0x4Ba3823828Dd28a1CB7b6231C4b39e74100F1603';
        return ((0, deploy_1.deploy)({
            msDelay: 1e3,
        })({
            RaribleUserToken: function () { return factory_1.Factory.ERC1155.RaribleUserToken(signer).deploy(name, symbol, contractURI, tokenURIPrefix, txSigner, { gasPrice: gasPrice }); }
        })
            .then(function (deploy) { return (deploy({})); }));
    }),
    'ZeroExToken': C.newTuple(function (signer) {
        var gasPrice = 5e9;
        var owner = signer.address;
        var initializeCaller = owner;
        var name = 'Millennium Sapphire';
        var symbol = 'MSTO';
        var decimals = 18;
        var initialSupply = ethers.BigNumber.from("".concat(15e7)).mul(ethers.BigNumber.from(10).pow(18));
        return ((0, deploy_1.deploy)({
            msDelay: 1e3,
        })({
            InitialMigration: function () { return factory_1.Factory.ZeroExToken.InitialMigration(signer).deploy(initializeCaller, { gasPrice: gasPrice }); },
            OwnableFeature: function () { return factory_1.Factory.ZeroExToken.OwnableFeature(signer).deploy({ gasPrice: gasPrice }); },
            SimpleFunctionRegistryFeature: function () { return factory_1.Factory.ZeroExToken.SimpleFunctionRegistryFeature(signer).deploy({ gasPrice: gasPrice }); },
            AccessControlFeature: function () { return factory_1.Factory.ZeroExToken.AccessControlFeature(signer).deploy({ gasPrice: gasPrice }); },
            ERC20AccessControlFeature: function () { return factory_1.Factory.ZeroExToken.ERC20AccessControlFeature(signer).deploy({ gasPrice: gasPrice }); },
        })
            .then(function (deploy) { return (deploy({
            ZeroEx: function (_a) {
                var InitialMigration = _a.InitialMigration;
                return factory_1.Factory.ZeroExToken.ZeroEx(signer).deploy(InitialMigration.address, { gasPrice: gasPrice });
            },
        })); })
            .then(function (deploy) { return (deploy({
            'InitialMigration::Bootstrap': function (contracts) { return (contracts.InitialMigration.initializeZeroEx(owner, name, symbol, decimals, initialSupply, contracts.ZeroEx.address, {
                registry: contracts.SimpleFunctionRegistryFeature.address,
                ownable: contracts.OwnableFeature.address,
                accessControl: contracts.AccessControlFeature.address,
                erc20AccessControl: contracts.ERC20AccessControlFeature.address,
            }, { gasLimit: 3e6, gasPrice: gasPrice })
                .then(console.log, console.log)
                .then(function () { return contracts.InitialMigration; })); },
        })); })
            .then(function (deploy) { return deploy({}); }));
    }),
    ERC721: C.newTuple(function (signer) {
        var gasPrice = "0x".concat(Number("".concat(1e7)).toString(16));
        var name = 'MSTO NFT';
        var symbol = 'MSTO';
        var baseTokenURI = 'ipfs://';
        return ((0, deploy_1.deploy)({
            msDelay: 1e3,
        })({
            SimpleERC721: function () { return factory_1.Factory.ERC721.SimpleERC721(signer).deploy(name, symbol, baseTokenURI, { gasPrice: gasPrice }); }
        })
            .then(function (deploy) { return (deploy({})); }));
    }),
    WhitelistMinimal: C.newTuple(function (signer) {
        var gasPrice = "0x".concat(Number("".concat(1e9)).toString(16));
        var name = 'Cyber Credit Token';
        var symbol = 'CCT';
        var decimals = 0;
        var cap = 10000;
        var jsonKVP = '{}';
        var operator = '0x335e85277255d14f8742af46ef0955dec5071d36';
        return ((0, deploy_1.deploy)({
            msDelay: 1e3,
        })({
            ERC20Whitelistable: function () { return factory_1.Factory.WhitelistableMinimal.ERC20Whitelistable(signer).deploy(name, symbol, decimals, cap, jsonKVP, operator, { gasPrice: gasPrice }); }
        })
            .then(function (deploy) { return (deploy({})); }));
    }),
    Bytecode: C.newTuple(function (signer) {
        var gasPrice = "0x".concat(Number("".concat(14e9)).toString(16));
        var name = 'Tai Shan Digital';
        var symbol = 'TS1';
        var decimals = 0;
        var cap = 13000000;
        var jsonKVP = '{}';
        var operator = '0x49dB499249d51f16036A9C1A51826a83E8937641';
        return ((0, deploy_1.deploy)({
            msDelay: 1e3,
        })({
            cctToken: function () { return factory_1.Factory.Bytecode.cctToken(signer).deploy(name, symbol, decimals, cap, { gasPrice: gasPrice }); },
            //Proxy: () => Factory.Bytecode.Proxy(signer).deploy({gasPrice}),
            //ERC20Whitelistable: () => Factory.Bytecode.ERC20Whitelistable(signer).deploy(name, symbol, decimals, cap, jsonKVP, operator, {gasPrice})
        })
            .then(function (deploy) { return (deploy({})); }));
    }),
    ERC1400: C.newTuple(function (signer) {
        var gasPrice = "0x".concat(Number("".concat(14e9)).toString(16));
        var tokenName = 'Polymath';
        var tokenSymbol = 'POLY';
        var tokenGranularity = 2;
        var initialControllers = [
            '0x7f9946b65bbe5a905494EcA487920BC2c9f72F38'
        ];
        var defaultPartitions = [
            '0xee102698ebe2592318178060eb742e5aa6aebf0a015d5199954b6525a4ccfbbe'
        ];
        return ((0, deploy_1.deploy)({
            msDelay: 1e3,
        })({
            ERC1820Registry: function () { return factory_1.Factory.ERC1400.ERC1820Registry(signer).deploy({ gasPrice: gasPrice }); },
        })
            .then(function (deploy) { return (deploy({
            ERC1400: function (_a) {
                var ERC1820Registry = _a.ERC1820Registry;
                return factory_1.Factory.ERC1400.ERC1400(signer).deploy(tokenName, tokenSymbol, tokenGranularity, initialControllers, defaultPartitions, ERC1820Registry.address, { gasPrice: gasPrice });
            },
        })); })
            .then(function (deploy) { return (deploy({})); }));
    }),
    PolymathCore: C.newTuple(function (signer) {
        var gasPrice = "0x".concat(Number("".concat(14e9)).toString(16));
        var name = 'Polymath';
        var symbol = 'POLY';
        var decimals = 18;
        var granularity = 1;
        var tokenDetails = 'a';
        var setupCost = 1;
        var isCostInPoly = false;
        var version = 'abc';
        var stLaunchFee = 0;
        var tickerRegFee = 0;
        var owner = '0xA396629a431dBF0a157729F1d3dF19439a982F4D';
        var initialControllers = [
            '0x7f9946b65bbe5a905494EcA487920BC2c9f72F38'
        ];
        var defaultPartitions = [
            '0xee102698ebe2592318178060eb742e5aa6aebf0a015d5199954b6525a4ccfbbe'
        ];
        return ((0, deploy_1.deploy)({
            msDelay: 1e3,
        })({
            PolyOracle: function () { return factory_1.Factory.PolymathCore.PolyOracle(signer).deploy({ gasPrice: gasPrice }); },
            STRGetter: function () { return factory_1.Factory.PolymathCore.STRGetter(signer).deploy({ gasPrice: gasPrice }); },
            PolyDistribution: function () { return factory_1.Factory.PolymathToken.PolyDistribution(signer).deploy(Date.now(), { gasPrice: gasPrice }); },
            TokenLib: function () { return factory_1.Factory.PolymathCore.TokenLib(signer).deploy({ gasPrice: gasPrice }); },
            PolymathRegistry: function () { return factory_1.Factory.PolymathCore.PolymathRegistry(signer).deploy({ gasPrice: gasPrice }); },
            ModuleRegistry: function () { return factory_1.Factory.PolymathCore.ModuleRegistry(signer).deploy({ gasPrice: gasPrice }); },
            FeatureRegistry: function () { return factory_1.Factory.PolymathCore.FeatureRegistry(signer).deploy({ gasPrice: gasPrice }); },
            SecurityTokenRegistry: function () { return factory_1.Factory.PolymathCore.SecurityTokenRegistry(signer).deploy({ gasPrice: gasPrice }); },
        })
            .then(function (deploy) { return (deploy({
            STGetter: function (_a) {
                var TokenLib = _a.TokenLib;
                return factory_1.Factory.PolymathCore.STGetter(signer, {
                    '__$8735903982d75af13b73cb250b5ff90a63$__': TokenLib.address.replace('0x', ''),
                }).deploy({ gasPrice: gasPrice });
            },
            SecurityToken: function (_a) {
                var TokenLib = _a.TokenLib;
                return factory_1.Factory.PolymathCore.SecurityToken(signer, {
                    '__$8735903982d75af13b73cb250b5ff90a63$__': TokenLib.address.replace('0x', ''),
                }).deploy({ gasPrice: gasPrice });
            },
            PolyToken: function (_a) {
                var PolyDistribution = _a.PolyDistribution;
                return factory_1.Factory.PolymathToken.PolyToken(signer).deploy(PolyDistribution.address, { gasPrice: gasPrice });
            },
            SecurityTokenProxy: function (_a) {
                var PolymathRegistry = _a.PolymathRegistry;
                return factory_1.Factory.PolymathCore.SecurityTokenProxy(signer).deploy(name, symbol, decimals, granularity, tokenDetails, PolymathRegistry.address, { gasPrice: gasPrice });
            },
        })); })
            .then(function (deploy) { return (deploy({
            DataStore: function () {
                return factory_1.Factory.PolymathCore.DataStore(signer).deploy({ gasPrice: gasPrice });
            },
            GeneralTransferManager: function (_a) {
                var SecurityTokenProxy = _a.SecurityTokenProxy, PolyToken = _a.PolyToken;
                return factory_1.Factory.PolymathCore.GeneralTransferManager(signer).deploy(SecurityTokenProxy.address, PolyToken.address, { gasPrice: gasPrice });
            },
            _0: function (_a) {
                var PolymathRegistry = _a.PolymathRegistry, ModuleRegistry = _a.ModuleRegistry, FeatureRegistry = _a.FeatureRegistry, SecurityTokenRegistry = _a.SecurityTokenRegistry, PolyToken = _a.PolyToken, PolyOracle = _a.PolyOracle, STRGetter = _a.STRGetter;
                return (Promise.resolve()
                    .then(function () {
                    var contractPolymathRegistry = new ethers.Contract(PolymathRegistry.address, (0, PolymathRegistry_1.PolymathRegistryAbi)(), signer);
                    var contractSecurityTokenRegistry = new ethers.Contract(SecurityTokenRegistry.address, (0, SecurityTokenRegistry_1.SecurityTokenRegistryAbi)(), signer);
                    return 0 ||
                        Promise.resolve()
                            .then(function () { return (contractPolymathRegistry.changeAddress('ModuleRegistry', ModuleRegistry.address)
                            .then(console.log)); })
                            .then(function () { return (contractPolymathRegistry.changeAddress('FeatureRegistry', FeatureRegistry.address)
                            .then(console.log)); })
                            .then(function () { return (contractPolymathRegistry.changeAddress('SecurityTokenRegistry', SecurityTokenRegistry.address)
                            .then(console.log)); })
                            .then(function () { return (contractPolymathRegistry.changeAddress('PolyToken', PolyToken.address)
                            .then(console.log)); })
                            .then(function () { return (contractPolymathRegistry.changeAddress('StablePolyUsdOracle', PolyOracle.address)
                            .then(console.log)); })
                            .then(function () { return (contractSecurityTokenRegistry.initialize(PolymathRegistry.address, stLaunchFee, tickerRegFee, owner, STRGetter.address)
                            .then(console.log)); });
                })
                    .then(function () { return new ethers.Contract(PolymathRegistry.address, '[]', signer); }));
            },
        })); })
            .then(function (deploy) { return (deploy({
            DataStoreFactory: function (_a) {
                var DataStore = _a.DataStore;
                return factory_1.Factory.PolymathCore.DataStoreFactory(signer).deploy(DataStore.address, { gasPrice: gasPrice });
            },
            GeneralTransferManagerFactory: function (_a) {
                var GeneralTransferManager = _a.GeneralTransferManager, PolymathRegistry = _a.PolymathRegistry;
                return factory_1.Factory.PolymathCore.GeneralTransferManagerFactory(signer).deploy(setupCost, GeneralTransferManager.address, PolymathRegistry.address, isCostInPoly, { gasPrice: gasPrice });
            },
        })); })
            .then(function (deploy) { return (deploy({
            STFactory: function (_a) {
                var PolymathRegistry = _a.PolymathRegistry, GeneralTransferManagerFactory = _a.GeneralTransferManagerFactory, DataStoreFactory = _a.DataStoreFactory, SecurityToken = _a.SecurityToken, STGetter = _a.STGetter;
                return factory_1.Factory.PolymathCore.STFactory(signer).deploy(PolymathRegistry.address, GeneralTransferManagerFactory.address, DataStoreFactory.address, version, SecurityToken.address, "0xc4d66de8000000000000000000000000".concat(STGetter.address.replace('0x', '')), { gasPrice: gasPrice });
            },
        })); })
            .then(function (deploy) { return (deploy({})); }));
    }),
});
exports.deployments = deployments;
var deployment = (deployments['PolymathCore'][0]);
exports.deployment = deployment;
