"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Common_1 = require("lib/Util/Common");
var Class_legacy_1 = require("lib/Common/Class.legacy");
var Fn_1 = require("lib/Common/Fn");
var Mixin = /** @class */ (function () {
    function Mixin(definition) {
        return (function (SuperClass) { return definition(SuperClass, function (_) { return _; }); });
    }
    return Mixin;
}());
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
var mix = (function (BaseClass) { return new MixinBuilder(BaseClass); });
var A = new Class_legacy_1.Class(function (a) {
    this.a = a;
});
var BMixin = (function (SuperClass) {
    var B = new Class_legacy_1.Class(function () {
        this.b = 2;
    });
    B.prototype.get_b = function () {
        return this.b;
    };
    return SuperClass.extend(B)(function (_) { return _; });
});
BMixin = new Mixin(function (SuperClass) {
    var B = new Class_legacy_1.Class(function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        console.log({ args: args });
        this.b = 2;
    });
    B.prototype.get_b = function () {
        return this.b;
    };
    return SuperClass.extend(B)(function (_) { return _; });
});
var CMixin = new Mixin(function (SuperClass, enhanceThis) {
    var C = new Class_legacy_1.Class(function () {
        this.c = '3';
    });
    C.prototype.get_c = function () {
        var instance = enhanceThis(this);
        var b = new Fn_1.Fn(SuperClass.prototype.get_b).apply(this, []);
        return "a=".concat(instance.a, ",b=").concat(b, ",c=").concat(this.c);
    };
    var ThisClass = SuperClass.extend(C)(function (_) { return _; });
    ThisClass.prototype.get_b;
    return ThisClass;
});
var ABC = ((0, Common_1.apply)(A)((0, Common_1.apply_)(function (_) { return BMixin(_); }))((0, Common_1.apply_)(function (_) { return CMixin(_); }))(function (_) { return _; }));
var abc = new ABC('d');
console.log(abc);
console.log(abc.get_b());
console.log(abc.get_c());
var ABC_ = mix(A).with(BMixin, CMixin);
abc = new ABC_('lol');
abc.b = 102;
console.log(abc);
console.log(abc.get_b());
console.log(abc.get_c());
