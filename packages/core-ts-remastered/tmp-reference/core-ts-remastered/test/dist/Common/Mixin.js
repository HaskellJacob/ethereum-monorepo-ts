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
var C = __importStar(require("lib/Common"));
var U = __importStar(require("lib/Util"));
(function () {
    var O = U.placeholder();
    var A = U.placeholder();
    var B = U.placeholder();
    var C0 = U.placeholder();
    var D = U.placeholder();
    var M = C.mix(O).with(A).with(B).with(C0, D).Class();
});
;
(function () {
    var C0 = new C.Class(function (a) {
        this.a = a;
    });
    var C1 = new C.Mixin(function (SuperClass, enhanceThis) {
        var C1 = new C.Class(function () {
            this.b = 2;
        });
        C1.prototype.get_b = function () {
            return this.b;
        };
        return C1;
    });
    var C2 = new C.Mixin(function (SuperClass, enhanceThis) {
        var C2 = new C.Class(function () {
            this.c = '3';
        });
        C2.prototype.get_c = function () {
            var instance = enhanceThis(this);
            return "b=".concat(instance.get_b(), ",c=").concat(this.c);
        };
        return C2;
    }, function (SuperClass, ThisClass) {
        ThisClass.prototype.get_b = function () {
            return new C.Fn(SuperClass.prototype.get_b).call(this) + 100;
        };
        return ThisClass;
    });
    var C012 = (U.apply(C0)(U.apply_(function (_) { return C1(_); }))(U.apply_(function (_) { return C2(_); }))(function (_) { return _; }));
    var a0 = new C012('d');
    console.log(a0);
    console.log(a0.get_b());
    console.log(a0.get_c());
    var C012_ = C.mix(C0).with(C1).with(C2).Class();
    a0 = new C012_('yo');
    a0.b = 102;
    console.log(a0);
    console.log(a0.get_b());
    console.log(a0.get_c());
})();
