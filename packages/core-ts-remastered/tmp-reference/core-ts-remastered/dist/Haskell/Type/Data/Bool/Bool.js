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
exports.BoolSymbols = exports.BoolMixin = exports.Bool = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Bool/TypeClass"));
var BoolSymbols = {
    Bool: Symbol('Bool'),
    True: Symbol('Bool.True'),
    False: Symbol('Bool.False'),
};
exports.BoolSymbols = BoolSymbols;
var _ = BoolSymbols;
var BoolMixin = new C.Mixin(function () {
    var Bool = new C.Class(function () {
        this[_.Bool] = true;
    });
    Bool.prototype.Bool = function (name) {
        return this[_[name]];
    };
    Bool.prototype.cata = function (fs) {
        if (this.Bool('True')) {
            return fs['True']();
        }
        else if (this.Bool('False')) {
            return fs['False']();
        }
        throw new Error();
    };
    Bool.prototype.and = function (other) {
        var _this = this;
        return (this.cata({
            True: function () { return (other.cata({
                True: function () { return _this.newTrue(); },
                False: function () { return _this.newFalse(); },
            })); },
            False: function () { return _this.newFalse(); },
        }));
    };
    Bool.prototype.or = function (other) {
        var _this = this;
        return (this.cata({
            True: function () { return _this.newTrue(); },
            False: function () { return (other.cata({
                True: function () { return _this.newTrue(); },
                False: function () { return _this.newFalse(); },
            })); },
        }));
    };
    Bool.prototype.xor = function (other) {
        var _this = this;
        return (this.cata({
            True: function () { return (other.cata({
                True: function () { return _this.newFalse(); },
                False: function () { return _this.newTrue(); },
            })); },
            False: function () { return (other.cata({
                True: function () { return _this.newTrue(); },
                False: function () { return _this.newFalse(); },
            })); },
        }));
    };
    Bool.prototype.not = function () {
        var _this = this;
        return (this.cata({
            True: function () { return _this.newFalse(); },
            False: function () { return _this.newTrue(); },
        }));
    };
    return Bool;
});
exports.BoolMixin = BoolMixin;
var Bool = (function () {
    var Bool = U.placeholder();
    var BoolBase = (function () {
        var BoolBase = new C.Class(function (type) {
            if (type === 'True') {
                this[_.True] = true;
                this[_.False] = false;
            }
            else if (type === 'False') {
                this[_.True] = false;
                this[_.False] = true;
            }
            else {
                throw new Error();
            }
        });
        BoolBase.prototype.newTrue = function () { return True(); };
        BoolBase.prototype.newFalse = function () { return False(); };
        return BoolBase;
    })();
    Bool = (C.mix(BoolBase)
        .with(BoolMixin)
        .Class());
    var True;
    True = function () { return new BoolAlias('True'); };
    var False;
    False = function () { return new BoolAlias('False'); };
    var and;
    and = function (a) { return function (b) { return a.and(b); }; };
    var or;
    or = function (a) { return function (b) { return a.or(b); }; };
    var xor;
    xor = function (a) { return function (b) { return a.xor(b); }; };
    var not;
    not = function (a) { return a.not(); };
    return P.Object.assign(Bool, {
        Base: BoolBase,
        True: True,
        False: False,
        and: and,
        or: or,
        xor: xor,
        not: not,
        TypeClass: TypeClass,
    });
})();
exports.Bool = Bool;
var BoolAlias = Bool;
