import * as T from 'lib/Type';
import { Class } from 'lib/Common/Class';
interface Mixin<TClass extends Class = Class, TSuperClassUnion extends Class = Class> {
    <TSuperClass extends T.Any.IntersectUnion<TSuperClassUnion> & Class>(SuperClass: TSuperClass): TSuperClass & TClass;
}
declare namespace Mixin {
    type TClass<TMixin> = TMixin extends Mixin<infer TClass, T.Any> ? TClass : never;
    type TSuperClassUnion<TMixin> = TMixin extends Mixin<T.Any, infer TSuperClassUnion> ? TSuperClassUnion : never;
    interface Definition0<TClass extends Class = Class, TSuperClassUnion extends Class = Class> {
        (SuperClass: T.Any.IntersectUnion<TSuperClassUnion> & Class, enhanceThis: (_: Class.TInterface<TClass>) => T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>, ThisClassThunk: () => Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>, OtherClassThunk: <TClass extends Class>() => Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>): TClass;
    }
    interface Definition1<TClass extends Class = Class, TSuperClassUnion extends Class = Class> {
        (SuperClass: T.Any.IntersectUnion<TSuperClassUnion> & Class, ThisClass: Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>): Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>;
    }
}
declare class Mixin<TClass extends Class, TSuperClassUnion extends Class> {
    constructor(def0: Mixin.Definition0<TClass, TSuperClassUnion>, def1?: Mixin.Definition1<TClass, TSuperClassUnion>);
}
declare class MixinBuilder<TBaseClass extends Class, TSuperClassUnion extends Class = TBaseClass> {
    BaseClass: T.Any.IntersectUnion<TSuperClassUnion> & Class;
    constructor(BaseClass: TBaseClass);
    /** mixins are applied from left to right */
    with<TSuperClassMixins extends Mixin[]>(...SuperClassMixins: TSuperClassMixins): ({
        0: MixinBuilder<never, never>;
        1: MixinBuilder<T.Any.Cast<T.Any.IntersectUnion<TSuperClassUnion>, Class>, [
            TSuperClassUnion: TSuperClassUnion | (TSuperClassMixins[number] extends infer TSuperClassMixin ? Mixin.TClass<TSuperClassMixin> : never)
        ][0]>;
    }[T.Any.Equal<1, (TSuperClassMixins[number] extends infer TSuperClassMixin ? (Mixin.TSuperClassUnion<TSuperClassMixin> extends infer TMixinSuperClass ? [
        TMixinSuperClass
    ] extends [never] ? 1 : T.Any.Contain<TSuperClassUnion, TMixinSuperClass> : 0) : 0)>]);
    Class(): T.Any.IntersectUnion<TSuperClassUnion>;
}
declare let mix: <TBaseClass extends Class>(BaseClass: TBaseClass) => MixinBuilder<TBaseClass>;
export { Mixin, MixinBuilder, mix };
