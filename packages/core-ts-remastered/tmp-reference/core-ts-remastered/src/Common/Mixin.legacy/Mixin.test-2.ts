import {Any} from 'lib/Type/Any'
import {Tuple} from 'lib/Type/Tuple'
import {deepCopy} from 'lib/Util/Deep'
import {apply, apply_} from 'lib/Util/Common'
import {Class, Class as ClassAlias} from 'lib/Common/Class.legacy'
import {Fn} from 'lib/Common/Fn';

interface Mixin<TClass extends Class = Class, TSuperClasses extends Class[] = Class[]> {
  <TSuperClass extends Any.IntersectUnion<TSuperClasses[number]>>(SuperClass: TSuperClass): TSuperClass & TClass;
}
declare namespace Mixin {
  type Class<TMixin> = TMixin extends Mixin<infer TClass, any> ? TClass : never;

  interface Definition<TClass extends ClassAlias = ClassAlias<any>, TSuperClasses extends ClassAlias[] = ClassAlias[]> {
    <TSuperClass extends Any.IntersectUnion<TSuperClasses[number]>>(SuperClass: TSuperClass, enhanceThis: (_: Class.Class<TClass>) => Class.Intersect<TSuperClasses> & Class.Class<TClass>): TClass;
  }
}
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

interface A {
  a: string;
}
let A = new Class(function (this: A, a: string) {
  this.a = a;
});
interface B {
  b: number;
  get_b: (this: B) => number;
}
let BMixin: Mixin<Class<B>> = (
  <TSuperClass extends Class>(SuperClass: TSuperClass) => {
    let B = new Class<B>(function (this: B) {
      this.b = 2;
    });
    B.prototype.get_b = function (this) {
      return this.b;
    };
    return SuperClass.extend(B)(_ => _);
  }
);
BMixin = new Mixin<Class<B>>(SuperClass => {
  let B = new Class<B>(function (this: B, ...args) {
    console.log({args});
    this.b = 2;
  });
  B.prototype.get_b = function (this) {
    return this.b;
  };
  return SuperClass.extend(B)(_ => _);
});
interface C {
  c: string;
  get_c: (this: C) => string;
}
let CMixin = new Mixin<Class<C>, [Class<A>, Class<B>]>((SuperClass, enhanceThis) => {
  let C = new Class<C>(function (this) {
    this.c = '3';
  });
  C.prototype.get_c = function (this) {
    let instance = enhanceThis(this);
    let b = new Fn(SuperClass.prototype.get_b).apply(this, []);
    return `a=${instance.a},b=${b},c=${this.c}`;
  };
  let ThisClass = SuperClass.extend(C)(_ => _);
  ThisClass.prototype.get_b;
  return ThisClass;
});
let ABC = (
  apply(A)
  (apply_(_ => BMixin(_)))
  (apply_(_ => CMixin(_)))
  (_ => _)
);

let abc = new ABC('d');
console.log(abc);
console.log(abc.get_b());
console.log(abc.get_c());

let s= mix(A).with(BMixin);
let ABC_ = mix(A).with(BMixin).with(CMixin as any as Mixin<Class<C>>).Class();
abc = new ABC_('lol');
abc.b = 102;
console.log(abc);
console.log(abc.get_b());
console.log(abc.get_c());

class MixinBuilder_<TBaseClass extends Class, TBaseClasses extends Class[] = [TBaseClass]> {
  BaseClass: Any.IntersectUnion<TBaseClasses[number]>;
  constructor(BaseClass: TBaseClass) {
    this.BaseClass = BaseClass as Any.IntersectUnion<TBaseClasses[number]>;
  }

  with<TSuperClassMixins extends Mixin<Class, TBaseClasses>[]>(...SuperClassMixins: TSuperClassMixins): MixinBuilder_<
    Class,
    [SubClasses:
      [...TBaseClasses, ...{[K in keyof TSuperClassMixins]: Class<Class.Class<Mixin.Class<TSuperClassMixins[K]>>>}]
    ][0]
  > {
    type TSubClass = [...TBaseClasses, ...{[K in keyof TSuperClassMixins]: Class<Class.Class<Mixin.Class<TSuperClassMixins[K]>>>}];
    let SubClass = SuperClassMixins.reduce((Class, SuperClassMixin) => SuperClassMixin(Class), this.BaseClass) as Class;
    return new MixinBuilder_<Class, TSubClass>(SubClass);
  }

  Class(): Any.IntersectUnion<TBaseClasses[number]> {
    return this.BaseClass;
  }
}
let ABC_0 = new MixinBuilder(A).with(BMixin).with(CMixin, CMixin, BMixin).Class();
abc = new ABC_0('lol');
abc.b = 101;
console.log(abc);
console.log(abc.get_b());
console.log(abc.get_c());