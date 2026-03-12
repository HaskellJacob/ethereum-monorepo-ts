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
var $ = __importStar(require("lib/$1"));
var es5_1 = require("lib/container/OrderedMap/es5");
var OrderedMapProxy = (function OrderedMapProxyThunk() {
    var OrderedMap = es5_1.OrderedMap.clone();
    var OrderedMapProxy;
    OrderedMapProxy = $.Constructor(function (pairs) {
        new $.Function(OrderedMap).apply(this, [pairs]);
        var instance = this;
        instance = new Proxy(instance, {});
        return 0 ||
            instance;
    });
    OrderedMapProxy.prototype = OrderedMap.prototype;
    OrderedMapProxy.prototype.constructor = OrderedMapProxy;
    OrderedMapProxy.static = OrderedMap.static;
    OrderedMapProxy.clone = OrderedMapProxyThunk;
    return OrderedMapProxy;
})();
