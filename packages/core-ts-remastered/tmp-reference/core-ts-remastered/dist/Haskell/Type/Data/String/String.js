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
exports.StringSymbols = exports.StringMixin = exports.String = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/String/TypeClass"));
var StringSymbols = {
    String: Symbol('String'),
    string: Symbol('string'),
};
exports.StringSymbols = StringSymbols;
var _ = StringSymbols;
var StringMixin = new C.Mixin(function () {
    var String = new C.Class(function () {
        this[_.String] = true;
    });
    String.prototype.String = function (name) {
        return this[_[name]];
    };
    String.prototype.toString = function () {
        return this[_.string];
    };
    String.prototype.concat = function (other) {
        return this.newString("".concat(this.toString()).concat(other.toString()));
    };
    return String;
});
exports.StringMixin = StringMixin;
var String = (function () {
    var String = U.placeholder();
    var StringBase = (function () {
        var StringBase = new C.Class(function (string) {
            if (string === void 0) { string = ''; }
            this[_.string] = string;
        });
        StringBase.prototype.newString = function (string) { return new StringAlias(string); };
        return StringBase;
    })();
    String = (C.mix(StringBase)
        .with(StringMixin)
        .Class());
    return P.Object.assign(String, {
        Base: StringBase,
        TypeClass: TypeClass,
    });
})();
exports.String = String;
var StringAlias = String;
