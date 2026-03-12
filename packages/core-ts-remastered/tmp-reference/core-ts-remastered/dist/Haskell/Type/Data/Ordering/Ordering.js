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
exports.OrderingSymbols = exports.OrderingMixin = exports.Ordering = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var UnionString_1 = require("lib/Haskell/Type/Data/UnionString");
var TypeClass = __importStar(require("lib/Haskell/Type/Data/Ordering/TypeClass"));
var OrderingSymbols = {
    Ordering: Symbol('Ordering'),
    LT: Symbol('Ordering.LT'),
    EQ: Symbol('Ordering.EQ'),
    GT: Symbol('Ordering.GT'),
};
exports.OrderingSymbols = OrderingSymbols;
var _ = OrderingSymbols;
var OrderingMixin = new C.Mixin(function () {
    var Ordering = new C.Class(function () { });
    Ordering.prototype.Ordering = function (name) {
        return this[_[name]];
    };
    Ordering.prototype.cata = function (fs) {
        var f = undefined;
        if (this.Ordering('LT'))
            f = fs['LT'] || fs['_'];
        if (this.Ordering('EQ'))
            f = fs['EQ'] || fs['_'];
        if (this.Ordering('GT'))
            f = fs['GT'] || fs['_'];
        if (f)
            return f(this);
        throw new Error();
    };
    Ordering.prototype.invert = function () {
        var _this = this;
        return (this.cata({
            LT: function () { return _this.newGT(); },
            EQ: function () { return _this.newEQ(); },
            GT: function () { return _this.newLT(); },
        }));
    };
    Ordering.prototype.compare = function (other) {
        var _this = this;
        return (this.cata({
            LT: function () { return (other.cata({
                LT: function () { return _this.newEQ(); },
                EQ: function () { return _this.newLT(); },
                GT: function () { return _this.newLT(); },
            })); },
            EQ: function () { return (other.cata({
                LT: function () { return _this.newGT(); },
                EQ: function () { return _this.newEQ(); },
                GT: function () { return _this.newLT(); },
            })); },
            GT: function () { return (other.cata({
                LT: function () { return _this.newGT(); },
                EQ: function () { return _this.newGT(); },
                GT: function () { return _this.newEQ(); },
            })); },
        }));
    };
    return Ordering;
});
exports.OrderingMixin = OrderingMixin;
var Ordering = (function () {
    var Ordering = U.placeholder();
    var OrderingBase = (function () {
        var OrderingBase = new C.Class(function (type) {
            var _this = this;
            this[_.Ordering] = true;
            new ((0, UnionString_1.UnionString)())(type).cata({
                LT: function () {
                    _this[_.LT] = true;
                    _this[_.EQ] = false;
                    _this[_.GT] = false;
                },
                EQ: function () {
                    _this[_.LT] = false;
                    _this[_.EQ] = true;
                    _this[_.GT] = false;
                },
                GT: function () {
                    _this[_.LT] = false;
                    _this[_.EQ] = false;
                    _this[_.GT] = true;
                },
            });
        });
        OrderingBase.prototype.newLT = function () { return LT(); };
        OrderingBase.prototype.newEQ = function () { return EQ(); };
        OrderingBase.prototype.newGT = function () { return GT(); };
        return OrderingBase;
    })();
    Ordering = (C.mix(OrderingBase)
        .with(OrderingMixin)
        .Class());
    var LT;
    LT = function () { return new OrderingAlias('LT'); };
    var EQ;
    EQ = function () { return new OrderingAlias('EQ'); };
    var GT;
    GT = function () { return new OrderingAlias('GT'); };
    return P.Object.assign(Ordering, {
        Base: OrderingBase,
        LT: LT,
        EQ: EQ,
        GT: GT,
        TypeClass: TypeClass,
    });
})();
exports.Ordering = Ordering;
var OrderingAlias = Ordering;
