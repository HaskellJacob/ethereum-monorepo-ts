import {UnionToIntersection, Extend, Cast} from 'lib/Type/Common'
import {Class, Class as ClassAlias} from 'lib/Common/Class.legacy'
import {Any} from 'lib/Type/Any'

interface Mixin<TClass extends Class = Class, TSuperClasses extends Class[] = Class[]> {
  <TSuperClass extends UnionToIntersection<TSuperClasses[number]>>(SuperClass: TSuperClass): TSuperClass & TClass;
}
declare namespace Mixin {
  type Class<TMixin> = TMixin extends Mixin<infer TClass> ? TClass : never;

  interface Definition<TClass extends ClassAlias = ClassAlias, TSuperClasses extends ClassAlias[] = ClassAlias[]> {
    <TSuperClass extends UnionToIntersection<TSuperClasses[number]>>(SuperClass: TSuperClass, enhanceThis: (_: Class.Class<TClass>) => Class.Intersect<TSuperClasses> & Class.Class<TClass>): TClass;
  }
}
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
class Mixin<TClass extends Class, TSuperClasses extends Class[]> {
  constructor(definition: Mixin.Definition<TClass, TSuperClasses>) {
    return (SuperClass => definition(SuperClass, _ => _ as Class.Intersect<TSuperClasses> & Class.Class<TClass>)) as Mixin<TClass, TSuperClasses>;
  }
}
class MixinBuilder<TBaseClass extends Class, TBaseClasses extends Class[] = [TBaseClass]> {
  BaseClass: Any.IntersectUnion<TBaseClasses[number]>;
  constructor(BaseClass: TBaseClass) {
    this.BaseClass = BaseClass as Any.IntersectUnion<TBaseClasses[number]>;
  }

  with<TSuperClassMixins extends Mixin<Class, TBaseClasses>[]>(...SuperClassMixins: TSuperClassMixins): MixinBuilder<
    Class,
    [SubClasses:
      [...TBaseClasses, ...{[K in keyof TSuperClassMixins]: Class<Class.Class<Mixin.Class<TSuperClassMixins[K]>>>}]
    ][0]
  > {
    type TSubClasses = [...TBaseClasses, ...{[K in keyof TSuperClassMixins]: Class<Class.Class<Mixin.Class<TSuperClassMixins[K]>>>}];
    let SubClass = SuperClassMixins.reduce((Class, SuperClassMixin) => SuperClassMixin(Class), this.BaseClass) as Class;
    return new MixinBuilder<Class, TSubClasses>(SubClass);
  }

  Class(): Any.IntersectUnion<TBaseClasses[number]> {
    return this.BaseClass;
  }
}
let mix: <TBaseClass extends Class>(BaseClass: TBaseClass) => MixinBuilder<TBaseClass> = (
  BaseClass => new MixinBuilder(BaseClass)
);

export {
  Mixin,
  MixinBuilder,
  mix,
}