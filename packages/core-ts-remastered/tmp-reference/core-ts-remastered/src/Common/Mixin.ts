import * as T from 'lib/Type'
import * as U from 'lib/Util'
import * as P from 'lib/Primitive'
import {Fn} from 'lib/Common/Fn'
import {Class} from 'lib/Common/Class'


interface Mixin<TClass extends Class = Class, TSuperClassUnion extends Class = Class> {
  <TSuperClass extends T.Any.IntersectUnion<TSuperClassUnion> & Class>(SuperClass: TSuperClass): TSuperClass & TClass;
}
declare namespace Mixin {
  type TClass<TMixin> = TMixin extends Mixin<infer TClass, T.Any> ? TClass : never;
  type TSuperClassUnion<TMixin> = TMixin extends Mixin<T.Any, infer TSuperClassUnion> ? TSuperClassUnion : never;

  interface Definition0<TClass extends Class = Class, TSuperClassUnion extends Class = Class> {
    (
      SuperClass: T.Any.IntersectUnion<TSuperClassUnion> & Class, 
      enhanceThis: (_: Class.TInterface<TClass>) => T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>,
      ThisClassThunk: () => Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>,
      OtherClassThunk: <TClass extends Class>() => Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>
    ): TClass;
  }
  interface Definition1<TClass extends Class = Class, TSuperClassUnion extends Class = Class> {
    (SuperClass: T.Any.IntersectUnion<TSuperClassUnion> & Class,
    ThisClass: Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>): 
    Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>;
  }
}
class Mixin<TClass extends Class, TSuperClassUnion extends Class> {
  constructor(def0: Mixin.Definition0<TClass, TSuperClassUnion>, def1: Mixin.Definition1<TClass, TSuperClassUnion> = (SuperClass, ThisClass) => ThisClass) {
    let instance = (
      SuperClass => {
        let ThisSuperClass = def0(
          SuperClass, 
          _ => _ as T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>,
          () => ThisClass,
          U.placeholder(() => ThisClass)
        );
        let ThisClass = ThisSuperClass.extend(SuperClass)(args => args as Class.TArgs<typeof SuperClass>) as Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>
        //let ThisClass = SuperClass.extend(ThisSuperClass)(args => args as Class.TArgs<TClass>) as Class<T.Any.IntersectUnion<TSuperClassUnion extends T.Any ? Class.TInterface<TSuperClassUnion> : never> & Class.TInterface<TClass>>;
        return def1(SuperClass, ThisClass);
      }
    ) as Mixin<TClass, TSuperClassUnion>;
    return instance;
  }
}
class MixinBuilder<TBaseClass extends Class, TSuperClassUnion extends Class = TBaseClass> {
  BaseClass: T.Any.IntersectUnion<TSuperClassUnion> & Class;
  constructor(BaseClass: TBaseClass) {
    this.BaseClass = BaseClass as T.Any.IntersectUnion<TSuperClassUnion> & Class;
  }
  /** mixins are applied from left to right */
  with<TSuperClassMixins extends Mixin[]>(...SuperClassMixins: TSuperClassMixins): (
    {
      0: MixinBuilder<never, never>;
      1: MixinBuilder<
        T.Any.Cast<T.Any.IntersectUnion<TSuperClassUnion>, Class>,
        [TSuperClassUnion:
          TSuperClassUnion | (TSuperClassMixins[number] extends infer TSuperClassMixin ? Mixin.TClass<TSuperClassMixin> : never)
        ][0]
      >;
    }[
      T.Any.Equal<1, (
        TSuperClassMixins[number] extends infer TSuperClassMixin ? (
          Mixin.TSuperClassUnion<TSuperClassMixin> extends infer TMixinSuperClass ?
          [TMixinSuperClass] extends [never] ?
          1 :
          T.Any.Contain<TSuperClassUnion, TMixinSuperClass> :
          0
        ) : 0
      )>
    ]
  ) {
    type T0SuperClassUnion = TSuperClassUnion | (TSuperClassMixins[number] extends infer TSuperClassMixin ? Mixin.TClass<TSuperClassMixin> : never);
    let SubClass = SuperClassMixins.reduce((Class, SuperClassMixin) => SuperClassMixin(Class), this.BaseClass) as Class;
    return new MixinBuilder<Class, T0SuperClassUnion>(SubClass) as never;
  }
  Class(): T.Any.IntersectUnion<TSuperClassUnion> {
    return this.BaseClass;
  }
}
let mix: <TBaseClass extends Class>(BaseClass: TBaseClass) => MixinBuilder<TBaseClass> = (
  BaseClass => new MixinBuilder(BaseClass)
);

export {Mixin, MixinBuilder, mix}