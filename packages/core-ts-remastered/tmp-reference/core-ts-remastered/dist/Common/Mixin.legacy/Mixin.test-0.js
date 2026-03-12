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
exports.MixinBuilder = exports.Mixin_ = exports.Mixin = void 0;
var Common_1 = require("lib/Util/Common");
var Mixin = /** @class */ (function () {
    function Mixin(definition) {
        return definition;
    }
    return Mixin;
}());
exports.Mixin = Mixin;
var Mixin_ = /** @class */ (function (_super) {
    __extends(Mixin_, _super);
    function Mixin_(definition) {
        var _this = _super.call(this, definition) || this;
        return definition;
    }
    return Mixin_;
}(Mixin));
exports.Mixin_ = Mixin_;
var MixinBuilder = /** @class */ (function () {
    function MixinBuilder(BaseClass) {
        this.BaseClass = BaseClass;
    }
    MixinBuilder.prototype.with = function () {
        var SuperClassMixins = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            SuperClassMixins[_i] = arguments[_i];
        }
        var SubClass = SuperClassMixins.reduce(function (Class, SuperClassMixin) { return SuperClassMixin(Class); }, this.BaseClass);
        return SubClass;
    };
    return MixinBuilder;
}());
exports.MixinBuilder = MixinBuilder;
var mix = (function (BaseClass) { return new MixinBuilder(BaseClass); });
var A = /** @class */ (function () {
    function A(a) {
        this.a = a;
    }
    return A;
}());
var BMixin = function (SuperClass) { return /** @class */ (function (_super) {
    __extends(class_1, _super);
    function class_1() {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        var _this = _super.apply(this, args) || this;
        _this.b = 2;
        return _this;
    }
    class_1.prototype.get_b = function () {
        return this.b;
    };
    return class_1;
}(SuperClass)); };
var AB = BMixin(A);
var ab = new AB(3);
var CMixin = function (SuperClass) { return /** @class */ (function (_super) {
    __extends(class_2, _super);
    function class_2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.c = 3;
        return _this;
    }
    class_2.prototype.get_c = function () {
        return this.c;
    };
    return class_2;
}(SuperClass)); };
var DMixin = new Mixin(function (SuperClass) { return /** @class */ (function (_super) {
    __extends(class_3, _super);
    function class_3() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.d = 4;
        return _this;
    }
    class_3.prototype.get_d = function () {
        return this.d;
    };
    return class_3;
}(SuperClass)); });
var EMixin = new Mixin_(function (SuperClass) { return /** @class */ (function (_super) {
    __extends(E, _super);
    function E() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.e = 5;
        return _this;
    }
    E.prototype.get_e = function () {
        return this.e;
    };
    return E;
}(SuperClass)); });
var yu = ((0, Common_1.apply)(A)((0, Common_1.apply_)(BMixin))((0, Common_1.apply_)(CMixin))((0, Common_1.apply_)(DMixin))((0, Common_1.apply_)(EMixin))(function (_) { return _; }));
var tty = new yu(3);
console.log({ tty: tty });
var A0 = /** @class */ (function (_super) {
    __extends(A0, _super);
    function A0() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return A0;
}(new MixinBuilder(A).with(BMixin, CMixin)));
var A1 = /** @class */ (function (_super) {
    __extends(A1, _super);
    function A1() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return A1;
}(mix(A).with(BMixin, CMixin, DMixin)));
var a1 = new A1(33);
console.log({
    a: a1.a,
    b: a1.get_b(),
    c: a1.get_c(),
    d: a1.get_d(),
});
