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
Object.defineProperty(exports, "__esModule", { value: true });
var A = /** @class */ (function () {
    function A(a) {
        this.a = a;
    }
    return A;
}());
var prototype = function () {
    var prototype = {};
    prototype.f = function () {
        return this.a;
    };
    prototype.g = function (f, u1) {
        return [f(this.a), u1];
    };
    return prototype;
};
A.prototype = prototype();
//let B: (new <T>(a: T) => A<T>);
var B;
B = A;
var C = /** @class */ (function (_super) {
    __extends(C, _super);
    function C(as, f, acc) {
        return _super.call(this, as.reduce(function (acc, a) { return f(acc, a); }, acc)) || this;
    }
    return C;
}(B));
var a = new B(123);
a = new C([1, 3, 5], function (a, b) { return a * b; }, 1);
console.log(a.g(function (a) { return [a * 3]; }, [3, 4]));
