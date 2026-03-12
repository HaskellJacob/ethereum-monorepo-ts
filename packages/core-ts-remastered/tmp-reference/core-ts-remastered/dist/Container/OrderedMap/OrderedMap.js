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
exports.OrderedMapSymbols = exports.OrderedMap = void 0;
var P = __importStar(require("lib/Primitive"));
var C = __importStar(require("lib/Common"));
var D = __importStar(require("lib/DataStructure"));
//import {AVLTreeAdaptor} from 'lib/Container/OrderedMap/Adaptor'
var AVLTreeAdaptor_1 = require("./Adaptor/AVLTreeAdaptor");
var OrderedMapSymbols = {
    OrderedMap: Symbol('OrderedMap<TKey,TValue>'),
    OrderedMapAdaptor: Symbol('OrderedMapAdaptor<TKey,TValue>'),
};
exports.OrderedMapSymbols = OrderedMapSymbols;
var _ = OrderedMapSymbols;
var OrderedMap = (function () {
    var OrderedMap;
    OrderedMap = function () { return (function () {
        var OrderedMap = new C.Class(function () {
            this[_.OrderedMap] = this[_.OrderedMapAdaptor] = true;
            this.adaptor = new ((0, AVLTreeAdaptor_1.AVLTreeAdaptor)());
        });
        OrderedMap.prototype.less = function (a, b) {
            return this.adaptor.less(a, b);
        };
        OrderedMap.prototype.get = function (key) {
            return this.adaptor.get(key);
        };
        OrderedMap.prototype.put = function (key, value) {
            return this.adaptor.put(key, value);
        };
        OrderedMap.prototype.delete = function (key) {
            return this.adaptor.delete(key);
        };
        OrderedMap.prototype.size = function () {
            return this.adaptor.size();
        };
        OrderedMap.prototype.forEach = function (callback) {
            return this.adaptor.forEach(callback);
        };
        OrderedMap.prototype.newFluent = function () { return new D.Fluent; };
        OrderedMap = C.mix(OrderedMap).with(D.FluentMixin).Class();
        return OrderedMap;
    })(); };
    return P.Object.assign(OrderedMap, {});
})();
exports.OrderedMap = OrderedMap;
