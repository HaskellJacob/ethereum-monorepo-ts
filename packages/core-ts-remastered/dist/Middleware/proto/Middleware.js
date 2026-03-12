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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Middleware = void 0;
var Any_1 = require("@jacob-haskell-curry/core/Middleware/proto/Any");
var All_1 = require("@jacob-haskell-curry/core/Middleware/proto/All");
var Middleware = /** @class */ (function () {
    function Middleware(fn) {
        this.fn = fn;
    }
    Middleware.Any = (0, Any_1.Any)(Middleware);
    Middleware.All = (0, All_1.All)(Middleware);
    return Middleware;
}());
exports.Middleware = Middleware;
function test_0() {
    var A = /** @class */ (function (_super) {
        __extends(A, _super);
        function A(a) {
            return _super.call(this, function (store, resolve, reject) {
                if (a % 2 == 0) {
                    resolve(__assign(__assign({}, store), { a: a }));
                }
                else {
                    reject(["odd ".concat(a)]);
                }
            }) || this;
        }
        return A;
    }(Middleware));
    var e = Middleware.Any(new A(3), new A(41), new A(141));
    e.fn({}, function (store) { return console.log({ store: store }); }, function (reaons) { return console.log({ reaons: reaons }); });
}
function test_1() {
    var m0 = new Middleware(function (store, resolve, reject) {
        resolve(__assign(__assign({}, store), { a: 33 }));
    });
    var m1 = new Middleware(function (store, resolve, reject) {
        resolve(__assign(__assign({}, store), { a: 33, b: store.a * 2 }));
    });
    var m = Middleware.All(m0, m1);
    m.fn({}, function (store) { return console.log({ store: store }); }, function (reaons) { return console.log({ reaons: reaons }); });
}
test_1();
