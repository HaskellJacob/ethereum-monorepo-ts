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
exports.MaybeSymbols = exports.MaybeMixin = exports.Maybe = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Maybe/TypeClass"));
var MaybeSymbols = {
    Maybe: Symbol('T0 -> Maybe T0'),
    Just: Symbol('T0 -> Maybe.Just T0'),
    Nothing: Symbol('Maybe.Nothing never'),
    value: Symbol('Maybe.prototype.value'),
};
exports.MaybeSymbols = MaybeSymbols;
var _ = MaybeSymbols;
var MaybeMixin = function () { return new C.Mixin(function () {
    var Maybe = new C.Class(function () {
        this[_.Maybe] = true;
    });
    Maybe.prototype.Maybe = function (name) {
        return this[_[name]];
    };
    Maybe.prototype.cata = function (fs) {
        var f = undefined;
        if (this.Maybe('Just')) {
            f = fs['Just'];
            if (f !== undefined) {
                return f(this.Maybe('value'), this);
            }
            f = fs['_'];
            if (f !== undefined) {
                return f(this);
            }
        }
        if (this.Maybe('Nothing')) {
            f = fs['Nothing'];
            if (f !== undefined) {
                return f(this);
            }
            f = fs['_'];
            if (f !== undefined) {
                return f(this);
            }
        }
        throw new Error();
    };
    Maybe.prototype.map = function (f) {
        var _this = this;
        return (this.cata({
            Just: function (value) { return _this.newJust(f(value)); },
            Nothing: function () { return _this.newNothing(); },
        }));
    };
    return Maybe;
}); };
exports.MaybeMixin = MaybeMixin;
var Maybe = (function () {
    var Maybe;
    Maybe = U.placeholder();
    var MaybeBase = function () { return (function () {
        var MaybeBase = new C.Class(function (type, value) {
            if (type === 'Just') {
                this[_.Just] = true;
                this[_.Nothing] = false;
                this[_.value] = value;
            }
            else if (type === 'Nothing') {
                this[_.Just] = false;
                this[_.Nothing] = true;
            }
        });
        MaybeBase.prototype.newJust = Just;
        MaybeBase.prototype.newNothing = Nothing;
        return MaybeBase;
    })(); };
    Maybe = function () { return (function () {
        var Maybe = (C.mix(MaybeBase())
            .with(MaybeMixin())
            .Class());
        return Maybe;
    })(); };
    var Just;
    Just = function (value) { return new (MaybeAlias())('Just', value); };
    var Nothing;
    Nothing = function () { return new (MaybeAlias())('Nothing', U.placeholder()); };
    return P.Object.assign(Maybe, {
        Just: Just,
        Nothing: Nothing,
        TypeClass: TypeClass,
    });
})();
exports.Maybe = Maybe;
var MaybeAlias = Maybe;
