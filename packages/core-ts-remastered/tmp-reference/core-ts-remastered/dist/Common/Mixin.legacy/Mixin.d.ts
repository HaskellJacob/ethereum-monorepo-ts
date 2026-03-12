import { UnionToIntersection } from 'lib/Type/Common';
import { Class, Class as ClassAlias } from 'lib/Common/Class.legacy';
import { Any } from 'lib/Type/Any';
interface Mixin<TClass extends Class = Class, TSuperClasses extends Class[] = Class[]> {
    <TSuperClass extends UnionToIntersection<TSuperClasses[number]>>(SuperClass: TSuperClass): TSuperClass & TClass;
}
declare namespace Mixin {
    type Class<TMixin> = TMixin extends Mixin<infer TClass> ? TClass : never;
    interface Definition<TClass extends ClassAlias = ClassAlias, TSuperClasses extends ClassAlias[] = ClassAlias[]> {
        <TSuperClass extends UnionToIntersection<TSuperClasses[number]>>(SuperClass: TSuperClass, enhanceThis: (_: Class.Class<TClass>) => Class.Intersect<TSuperClasses> & Class.Class<TClass>): TClass;
    }
}
declare class Mixin<TClass extends Class, TSuperClasses extends Class[]> {
    constructor(definition: Mixin.Definition<TClass, TSuperClasses>);
}
declare class MixinBuilder<TBaseClass extends Class, TBaseClasses extends Class[] = [TBaseClass]> {
    BaseClass: Any.IntersectUnion<TBaseClasses[number]>;
    constructor(BaseClass: TBaseClass);
    with<TSuperClassMixins extends Mixin<Class, TBaseClasses>[]>(...SuperClassMixins: TSuperClassMixins): MixinBuilder<Class, [
        SubClasses: [
            ...TBaseClasses,
            ...{
                [K in keyof TSuperClassMixins]: Class<Class.Class<Mixin.Class<TSuperClassMixins[K]>>>;
            }
        ]
    ][0]>;
    Class(): Any.IntersectUnion<TBaseClasses[number]>;
}
declare let mix: <TBaseClass extends Class>(BaseClass: TBaseClass) => MixinBuilder<TBaseClass>;
export { Mixin, MixinBuilder, mix, };
