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
exports.mix = exports.MixinBuilder = exports.Mixin = void 0;
var U = __importStar(require("lib/Util"));
var Mixin = /** @class */ (function () {
    function Mixin(def0, def1) {
        if (def1 === void 0) { def1 = function (SuperClass, ThisClass) { return ThisClass; }; }
        var instance = (function (SuperClass) {
            var ThisSuperClass = def0(SuperClass, function (_) { return _; }, function () { return ThisClass; }, U.placeholder(function () { return ThisClass; }));
            var ThisClass = ThisSuperClass.extend(SuperClass)(function (args) { return args; });
            //let ThisClass = SuperClass.extend(ThisSuperClass)(args => args as Class.TArgs<TClass>) as Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>;
            return def1(SuperClass, ThisClass);
        });
        return instance;
    }
    return Mixin;
}());
exports.Mixin = Mixin;
var MixinBuilder = /** @class */ (function () {
    function MixinBuilder(BaseClass) {
        this.BaseClass = BaseClass;
    }
    /** mixins are applied from left to right */
    MixinBuilder.prototype.with = function () {
        var SuperClassMixins = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            SuperClassMixins[_i] = arguments[_i];
        }
        var SubClass = SuperClassMixins.reduce(function (Class, SuperClassMixin) { return SuperClassMixin(Class); }, this.BaseClass);
        return new MixinBuilder(SubClass);
    };
    MixinBuilder.prototype.Class = function () {
        return this.BaseClass;
    };
    return MixinBuilder;
}());
exports.MixinBuilder = MixinBuilder;
var mix = (function (BaseClass) { return new MixinBuilder(BaseClass); });
exports.mix = mix;
