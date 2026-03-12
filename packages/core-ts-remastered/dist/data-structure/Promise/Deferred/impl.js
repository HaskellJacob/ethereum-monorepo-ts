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
exports.DeferredMixin = exports.Deferred = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var impl_1 = require("lib/data-structure/Promise/impl");
var DeferredInternalKeys = {
    Deferred: Symbol(),
};
var _ = DeferredInternalKeys;
var DeferredMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        var _this = this;
        this[_.Deferred] = true;
        this.promise = new (impl_1.Promise.ES6)(function (resolve, reject) {
            _this.resolve = resolve;
            _this.reject = reject;
        });
    }), function (Deferred) {
        Deferred.prototype.Deferred = (0, common_1.callMethod)(Deferred, _);
        var Static = Deferred.prototype.Deferred.static;
        Static = Deferred.prototype.Deferred.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Deferred] === true;
        });
        Deferred.prototype.new = function () {
            return newDeferred(this);
        };
        Deferred.prototype.newDeferred = function () {
            var Static = this.Deferred.static;
            return this.new();
        };
        return Deferred;
    });
});
exports.DeferredMixin = DeferredMixin;
var Deferred = (function () {
    var Deferred;
    Deferred = (function () {
        var Deferred;
        Deferred = (function () {
            return 0 ||
                $.applyL(DeferredSuper())($.applyR(function (_) { return DeferredMixin()(_); }))(function (_) { return _; });
        })();
        var cloneDeferred = function () { return DeferredThunk(); };
        cloneDeferred = function () {
            var NextDeferred = DeferredThunk();
            var callMethod = NextDeferred.prototype.Deferred;
            $.Class.clone(Deferred, NextDeferred);
            NextDeferred.prototype.Deferred = callMethod;
            return NextDeferred;
        };
        Deferred.static = Deferred.prototype.Deferred.static;
        Deferred.static.static = Deferred.static;
        /*
        Deferred.ES6 = Deferred.prototype.Deferred.static.ES6 = (function () {
          interface ES6<T0> extends HKT<'Deferred', T0> {}
          class ES6<T0> {
            constructor() {
              new $.Function(Deferred).call(this);
            }
          }
          ES6.prototype = Object.create(Deferred.prototype);
          return ES6 as typeof Deferred['ES6'];
        })();
        */
        Deferred.static.ES6 = Deferred;
        Deferred.static.clone = cloneDeferred;
        Deferred.static.hof = {};
        $.initializeProperties(Deferred.static, Deferred);
        return Deferred;
    });
    var DeferredThunk = Deferred;
    Deferred.Super = (function () {
        return $.applyL(new $.Class(function () {
            this.ctorArgs = function () { return []; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var DeferredSuper = Deferred.Super;
    var Static = Deferred().static;
    $.initializeProperties(Static, Deferred, 'ES6', 'clone', 'is', 'hof');
    return Deferred;
})();
exports.Deferred = Deferred;
exports.default = Deferred;
var newDeferred = (function (thisArg) {
    return new (thisArg.constructor /* || Deferred<T0>()*/)();
});
