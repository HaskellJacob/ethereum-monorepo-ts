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
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.String = void 0;
var $ = __importStar(require("lib/$"));
var impl_1 = require("lib/data-structure/String/Proxy/impl");
var InternalKeys = {
    ES5: Symbol(),
};
var _ = InternalKeys;
var StringBase;
StringBase = (_a = /** @class */ (function () {
        function class_1() {
        }
        return class_1;
    }()),
    __setFunctionName(_a, "StringBase"),
    _a.String = true,
    _a.ES5 = $.placeholder(),
    _a.setES5 = $.placeholder(),
    _a.clone = $.placeholder(),
    _a);
var String_;
String_ = (function String() {
    var StringES6 = /** @class */ (function (_super) {
        __extends(StringES6, _super);
        function StringES6(str) {
            var _this = _super.call(this) || this;
            return 0 ||
                new (StringES6.ES5())(str);
        }
        var _b;
        _b = _.ES5;
        StringES6[_b] = (0, impl_1.StringProxy)();
        StringES6.ES5 = (function () {
            return StringES6[_.ES5];
        });
        StringES6.setES5 = (function (ES5) {
            StringES6[_.ES5] = ES5;
        });
        StringES6.clone = (function () {
            var ctor = String();
            ctor.setES5(StringES6.ES5().clone());
            return ctor;
        });
        StringES6.toLowerCase = (function (ctor) {
            ctor.setES5(impl_1.StringProxy.toLowerCase()(ctor.clone().ES5()));
            return ctor;
        });
        StringES6.ignoreCharacter = (function (predicate) {
            return function (ctor) {
                ctor.setES5(impl_1.StringProxy.ignoreCharacter(predicate)(ctor.clone().ES5()));
                return ctor;
            };
        });
        return StringES6;
    }(StringBase));
    return StringES6;
})();
var String;
exports.String = String = $.T.Object.assign(String_, {
    Base: StringBase,
});
exports.default = String;
