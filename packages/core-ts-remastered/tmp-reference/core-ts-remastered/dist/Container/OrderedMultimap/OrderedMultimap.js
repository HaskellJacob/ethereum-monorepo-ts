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
exports.OrderedMultimapSymbols = exports.OrderedMultimap = void 0;
var P = __importStar(require("lib/Primitive"));
var C = __importStar(require("lib/Common"));
var D = __importStar(require("lib/DataStructure"));
var AVLTreeAdaptor_1 = require("./Adaptor/AVLTreeAdaptor");
var OrderedMultimapSymbols = {
    OrderedMultimap: Symbol('OrderedMap<TKey,TValue>'),
    OrderedMultimapAdaptor: Symbol('OrderedMapAdaptor<TKey,TValue>'),
};
exports.OrderedMultimapSymbols = OrderedMultimapSymbols;
var _ = OrderedMultimapSymbols;
var OrderedMultimap = (function () {
    var OrderedMultimap;
    OrderedMultimap = function () { return (function () {
        var OrderedMultimap = new C.Class(function () {
            this[_.OrderedMultimap] = this[_.OrderedMultimapAdaptor] = true;
            this.adaptor = new ((0, AVLTreeAdaptor_1.AVLTreeAdaptor)());
        });
        OrderedMultimap.prototype.less = function (a, b) {
            return this.adaptor.less(a, b);
        };
        OrderedMultimap.prototype.get = function (key) {
            return this.adaptor.get(key);
        };
        OrderedMultimap.prototype.put = function (key, value) {
            return this.adaptor.put(key, value);
        };
        OrderedMultimap.prototype.delete = function (key) {
            return this.adaptor.delete(key);
        };
        OrderedMultimap.prototype.size = function () {
            return this.adaptor.size();
        };
        OrderedMultimap.prototype.forEach = function (callback) {
            return this.adaptor.forEach(callback);
        };
        OrderedMultimap.prototype.newFluent = function () { return new D.Fluent; };
        OrderedMultimap = C.mix(OrderedMultimap).with(D.FluentMixin).Class();
        return OrderedMultimap;
    })(); };
    return P.Object.assign(OrderedMultimap, {});
})();
exports.OrderedMultimap = OrderedMultimap;
