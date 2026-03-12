"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mix = exports.MixinBuilder = exports.Mixin = void 0;
/*
class MixinBuilder<TBaseClass extends Class> {
  BaseClass: TBaseClass;
  constructor(BaseClass: TBaseClass) {
    this.BaseClass = BaseClass;
  }

  with<TSuperClassMixins extends Mixin[]>(...SuperClassMixins: TSuperClassMixins): [SubClass:
    TBaseClass & Class<UnionToIntersection<TSuperClassMixins[number] extends infer TSuperClassMixin ? TSuperClassMixin extends any ? Class.Class<Mixin.Class<TSuperClassMixin>> : never : never> & {}>
  ][0] {
    type TSubClass = TBaseClass & Class<UnionToIntersection<TSuperClassMixins[number] extends infer TSuperClassMixin ? TSuperClassMixin extends any ? Class.Class<Mixin.Class<TSuperClassMixin>> : never : never> & {}>;
    let SubClass = SuperClassMixins.reduce((Class, SuperClassMixin) => SuperClassMixin(Class) as TSubClass, this.BaseClass as TSubClass);
    return SubClass;
  }
}
*/
var Mixin = /** @class */ (function () {
    function Mixin(definition) {
        return (function (SuperClass) { return definition(SuperClass, function (_) { return _; }); });
    }
    return Mixin;
}());
exports.Mixin = Mixin;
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
