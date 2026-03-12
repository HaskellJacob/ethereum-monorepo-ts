import { UnionToIntersection } from 'lib/Type/Common';
interface Class {
}
declare namespace Class {
    interface Constructor<TClass extends Class = Class, TArgs extends any[] = any[]> {
        new (...args: TArgs): TClass;
        prototype: TClass & {
            constructor: unknown;
        };
    }
    namespace Constructor {
        type Class<TConstructor> = TConstructor extends Class.Constructor<infer TClass, any> ? TClass : never;
    }
}
interface Mixin<TClass extends Class.Constructor = Class.Constructor> {
    <TSuperClass extends Class.Constructor>(SuperClass: TSuperClass): TClass & TSuperClass;
}
declare namespace Mixin {
    type Class<TMixin> = TMixin extends Mixin<infer TClass> ? TClass : never;
    interface Definition<TClass extends Class.Constructor = Class.Constructor> {
        <TSuperClass extends Class.Constructor>(SuperClass: TSuperClass): TClass;
    }
}
declare class Mixin<TClass extends Class.Constructor = Class.Constructor> {
    constructor(definition: Mixin<TClass>);
}
declare class Mixin_<TClass extends Class.Constructor = Class.Constructor> extends Mixin<TClass> {
    constructor(definition: Mixin.Definition<TClass>);
}
declare class MixinBuilder<TBaseClass extends Class.Constructor> {
    BaseClass: TBaseClass;
    constructor(BaseClass: TBaseClass);
    with<TSuperClassMixins extends Mixin[]>(...SuperClassMixins: TSuperClassMixins): [
        SubClass: Class.Constructor<UnionToIntersection<TSuperClassMixins[number] extends infer TSuperClassMixin ? TSuperClassMixin extends any ? Class.Constructor.Class<Mixin.Class<TSuperClassMixin>> : never : never> & Class> & TBaseClass
    ][0];
}
interface C {
    c: number;
    get_c: () => number;
}
export { Class, Mixin, Mixin_, MixinBuilder, C, };
