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
exports.UnionStringSymbols = exports.UnionStringMixin = exports.UnionString = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var String_1 = require("lib/Haskell/Type/Data/String");
var TypeClass = __importStar(require("lib/Haskell/Type/Data/UnionString/TypeClass"));
var UnionStringSymbols = {
    UnionString: Symbol('TUnion -> UnionString TUnion'),
};
exports.UnionStringSymbols = UnionStringSymbols;
var _ = UnionStringSymbols;
var UnionStringMixin = function () { return (new C.Mixin(function () {
    var UnionString = new C.Class(function () { });
    UnionString.prototype.UnionString = function (name) {
        return this[_[name]];
    };
    UnionString.prototype.cata = function (fs) {
        var string = this.String('string');
        if (string in fs) {
            return fs[string]();
        }
        throw new Error();
    };
    return UnionString;
})); };
exports.UnionStringMixin = UnionStringMixin;
var UnionString = (function () {
    var UnionString = U.placeholder();
    var UnionStringBase = function () { return (function () {
        var UnionStringBase = (C.mix(String_1.String.Base)
            .with(String_1.StringMixin)
            .Class());
        UnionStringBase.prototype[_.UnionString] = true;
        UnionStringBase.prototype.newUnionString = function (string) { return new (UnionStringAlias())(string); };
        return UnionStringBase;
    })(); };
    UnionString = function () { return (function () {
        var UnionString = (C.mix(UnionStringBase())
            .with(UnionStringMixin())
            .Class());
        return UnionString;
    })(); };
    return P.Object.assign(UnionString, {
        TypeClass: TypeClass,
    });
})();
exports.UnionString = UnionString;
var UnionStringAlias = UnionString;
