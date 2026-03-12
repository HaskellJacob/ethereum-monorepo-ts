"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateConfig = exports.config = exports.parseConfig = void 0;
var path = __importStar(require("path"));
var fs = __importStar(require("fs"));
var yaml = __importStar(require("yaml"));
var core_1 = require("@jacob-haskell-curry/core");
var blobpath = path.resolve(process.cwd(), 'config/yml/app/main.bep20.yml');
var configTG = core_1.TG.Object({
    nonce: core_1.TG.String(),
    secretKey: core_1.TG.String(),
    jsonRpcProviderUrl: core_1.TG.String(),
    jsonRpcProviderUrls: core_1.TG.Array(core_1.TG.String()),
    privateKeyOperator: core_1.TG.String(),
    nonceExpiryTime: core_1.TG.Int(),
    pollGasPricePeriod: core_1.TG.Int(),
    deployExpiryTime: core_1.TG.Int(),
    deployGasLimit: core_1.TG.Int(),
    tokenDecimals: core_1.TG.Int(),
    addressToken: core_1.TG.String(),
    addressController: core_1.TG.String(),
    privateKeyWallet: core_1.TG.String(),
    entropy: core_1.TG.String(),
    signingKey: core_1.TG.String(),
    httpBasePath: core_1.TG.String(),
    port: core_1.TG.Int(),
    cache: core_1.TG.Object({
        block: core_1.TG.Int(),
        blockStep: core_1.TG.Int(),
    }),
    apex: core_1.TG.Object({
        ws: core_1.TG.Object({
            gatewayUrl: core_1.TG.String(),
            auth: core_1.TG.Object({
                apiKey: core_1.TG.String(),
                signature: core_1.TG.String(),
                userId: core_1.TG.String(),
                nonce: core_1.TG.String(),
            }),
        }),
        wsPublic: core_1.TG.Object({
            gatewayUrl: core_1.TG.String(),
            auths: core_1.TG.Array(core_1.TG.Object({
                apiKey: core_1.TG.String(),
                signature: core_1.TG.String(),
                userId: core_1.TG.String(),
                nonce: core_1.TG.String(),
            })),
        }),
        ProductId: core_1.TG.Int(),
        AccountProviderId: core_1.TG.Int(),
        TicketStep: core_1.TG.Int(),
        FindTicketPeriod: core_1.TG.Int(),
        MinTicketNumber: core_1.TG.Int(),
    }),
});
console.log(configTG.toString());
var parseConfig = function () {
    try {
        var config_1 = yaml.parse(fs.readFileSync(blobpath, 'utf8'));
        configTG.asyncGuard(config_1)(function (target) { }, function (stackTrace) { throw stackTrace; });
        return config_1;
    }
    catch (err) {
        console.error(err.guard.path());
        throw new Error("The config is invalid.");
    }
};
exports.parseConfig = parseConfig;
var config;
exports.config = config = function () {
    var conf = parseConfig();
    conf.httpPath = function (relPath) { return "".concat(conf.httpBasePath).concat(relPath); };
    return conf;
};
var updateConfig = function (partialConfig) {
    var config = parseConfig();
    deepMerge(config, partialConfig);
    fs.writeFileSync(blobpath, yaml.stringify(config));
    return config;
};
exports.updateConfig = updateConfig;
var deepMerge = function (a, b, f) {
    if (f === void 0) { f = function (a, b) { return b; }; }
    ;
    (function merge(a, b) {
        if (typeof a === 'object' && typeof b === 'object') {
            for (var k in b) {
                if (k in a) {
                    var ak = a[k], bk = b[k];
                    a[k] = merge(ak, bk);
                }
                else {
                    a[k] = b[k];
                }
            }
            return a;
        }
        return f(a, b);
    })(a, b);
    return a;
};
function test() {
    var a = {
        w: 2,
        s: {
            r: 12,
            c: 88,
            e: {
                lol: 's'
            }
        }
    };
    var b = {
        r: 44,
        s: {
            r: 50,
            d: 100,
            f: {
                a: 123,
            }
        }
    };
    console.log(deepMerge(a, b, function (a, b) { return a + b; }));
}
