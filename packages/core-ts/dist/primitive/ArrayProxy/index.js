"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Array = exports.$Array = void 0;
__exportStar(require("lib/primitive/ArrayProxy/impl"), exports);
var impl_1 = require("lib/primitive/ArrayProxy/impl");
var function_1 = require("lib/function");
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var ArrayProxyES6 = /** @class */ (function () {
    function ArrayProxyES6(array) {
        new function_1.$Fn((0, impl_1.$ArrayProxy)()).apply(this, [array]);
    }
    ArrayProxyES6.innerClone = (function () {
        var next = /** @class */ (function (_super) {
            __extends(class_2, _super);
            function class_2() {
                return _super !== null && _super.apply(this, arguments) || this;
            }
            return class_2;
        }(ArrayProxyES6));
        TP.Object.assign(next.prototype, (0, impl_1.$ArrayProxy)().prototype);
        return next;
    });
    return ArrayProxyES6;
}());
var $ArrayProxyES6;
exports.Array = exports.$Array = $ArrayProxyES6 = (function $ArrayProxyES6() {
    return (0, class_1.$ES6Class)()(ArrayProxyES6.innerClone(), {
        clone: $ArrayProxyES6,
    });
})();
