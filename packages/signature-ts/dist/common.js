"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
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
exports.JsonSignerHMAC_SHA256 = exports.signJson = exports.encodeJson = void 0;
var Class_1 = require("@packages/core/common/Class");
var C = __importStar(require("crypto-js"));
var encodeJson = (function (delimiter, keyValueMerger) {
    if (delimiter === void 0) { delimiter = '&'; }
    if (keyValueMerger === void 0) { keyValueMerger = function (key, stringifiedValue) { return "".concat(key, "=").concat(stringifiedValue); }; }
    return function (json) { return ((function encode(json, level) {
        if (level === void 0) { level = 0; }
        var encoded = "%".concat(level, "%(");
        var i = 0, n = 0;
        for (var key in json) {
            n++;
        }
        for (var key in json) {
            var value = json[key];
            var shouldSkip = false;
            if (typeof value === 'object') {
                encoded += "".concat(key, "=").concat(encode(value, level + 1));
            }
            else if (typeof value === 'string') {
                encoded += keyValueMerger(key, "\"".concat(value, "\""));
            }
            else if (typeof value === 'number' || typeof value === 'boolean') {
                encoded += keyValueMerger(key, "".concat(value));
            }
            else if (!(shouldSkip = typeof value === 'undefined')) {
                encoded += keyValueMerger(key, "\"".concat(value, "\""));
            }
            if ((i++, shouldSkip)) {
                if (encoded.charAt(encoded.length - 1) === delimiter) {
                    encoded = encoded.slice(0, encoded.length - 1);
                }
            }
            else if (i ^ n) {
                encoded += delimiter;
            }
        }
        encoded += ')';
        return encoded;
    })(json)); };
});
exports.encodeJson = encodeJson;
var signJson = (function (sign) { return function (delimiter, keyValueMerger) { return function (json) {
    var message = encodeJson(delimiter, keyValueMerger)(json);
    return sign(message);
}; }; });
exports.signJson = signJson;
var JsonSignerHMAC_SHA256 = (function () {
    var JsonSignerHMAC_SHA256 = Class_1.Class.create(function (signingKey, delimiter, keyValueMerger) {
        if (delimiter === void 0) { delimiter = '&'; }
        if (keyValueMerger === void 0) { keyValueMerger = function (key, stringifiedValue) { return "".concat(key, "=").concat(stringifiedValue); }; }
        this.signingKey = signingKey;
        this.delimiter = delimiter;
        this.keyValueMerger = keyValueMerger;
    });
    JsonSignerHMAC_SHA256.prototype.sign = function (json) {
        var _this = this;
        return (signJson(function (message) { return ({
            message: message,
            messageDigest: C.HmacSHA256(message, _this.signingKey).toString(),
        }); })(this.delimiter, this.keyValueMerger)(json));
    };
    return JsonSignerHMAC_SHA256;
})();
exports.JsonSignerHMAC_SHA256 = JsonSignerHMAC_SHA256;
