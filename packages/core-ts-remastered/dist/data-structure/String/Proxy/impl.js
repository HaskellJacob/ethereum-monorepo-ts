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
exports.StringProxyMixin = exports.StringProxy = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/String/impl");
var StringProxyMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        var instance = this;
        Object.defineProperty(instance, 'length', {
            get: function () {
                return this.String('_')('str').length;
            },
            /*
            set: function (this: HKT<String>, length: number) {
              if (length < 0) {
                length = 0;
              }
              return this.String('_')('str').length = length;
            },
            */
        });
        instance = instance.middleware(instance);
        instance = new Proxy(instance, {
            get: function (target, prop) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    return target.newString(target.String('_')('str')[index]);
                }
                return target[prop];
            },
            set: function (target, prop, value) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    target.transplant(target.replaceAt(index)(value));
                    return true;
                }
                target[prop] = value;
                return true;
            }
        });
        return instance;
    }), function (StringProxy) {
        return StringProxy;
    });
});
exports.StringProxyMixin = StringProxyMixin;
var StringProxy = (function () {
    var StringProxy;
    StringProxy = (function () {
        return $.applyL(impl_1.String.Super())($.applyR(function (_) { return (0, impl_1.StringMixin)()(_); }))($.applyR(function (_) { return StringProxyMixin()(_); }))(function (_) { return _; });
    });
    return 0 ||
        $.T.Object.assign(StringProxy, $.create({
            toLowerCase: impl_1.String.toLowerCase,
            ignoreCharacter: impl_1.String.ignoreCharacter,
        }));
})();
exports.StringProxy = StringProxy;
exports.default = StringProxy;
