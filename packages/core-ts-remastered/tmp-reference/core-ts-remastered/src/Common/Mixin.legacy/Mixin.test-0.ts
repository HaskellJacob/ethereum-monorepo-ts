import {UnionToIntersection, Extend, Cast} from 'lib/Type/Common'
import {deepCopy} from 'lib/Util/Deep'
import {apply, apply_} from 'lib/Util/Common'

interface Class {}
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
class Mixin<TClass extends Class.Constructor = Class.Constructor> {
  constructor(definition: Mixin<TClass>) {
    return definition;
  }
}

class Mixin_<TClass extends Class.Constructor = Class.Constructor> extends Mixin<TClass> {
  constructor(definition: Mixin.Definition<TClass>) {
    super(definition as Mixin<TClass>);
    return definition as Mixin<TClass>;
  }
}

class MixinBuilder<TBaseClass extends Class.Constructor> {
  BaseClass: TBaseClass;
  constructor(BaseClass: TBaseClass) {
    this.BaseClass = BaseClass;
  }

  with<TSuperClassMixins extends Mixin[]>(...SuperClassMixins: TSuperClassMixins): [SubClass:
    Class.Constructor<UnionToIntersection<TSuperClassMixins[number] extends infer TSuperClassMixin ? TSuperClassMixin extends any ? Class.Constructor.Class<Mixin.Class<TSuperClassMixin>> : never : never> & Class> & TBaseClass
  ][0] {
    type TSubClass = Class.Constructor<UnionToIntersection<TSuperClassMixins[number] extends infer TSuperClassMixin ? TSuperClassMixin extends any ? Class.Constructor.Class<Mixin.Class<TSuperClassMixin>> : never : never> & Class.Constructor.Class<TBaseClass>> & TBaseClass;
    let SubClass = SuperClassMixins.reduce((Class, SuperClassMixin) => SuperClassMixin(Class) as TSubClass, this.BaseClass as TSubClass);
    return SubClass;
  }
}

let mix: <TBaseClass extends Class.Constructor>(BaseClass: TBaseClass) => MixinBuilder<TBaseClass> = (
  BaseClass => new MixinBuilder(BaseClass)
);

class A {
  a: number;
  constructor(a: number) {
    this.a = a;
  }
}
interface B {
  b: number;
  get_b: () => number;
}
let BMixin: Mixin<Class.Constructor<B>> = <TSuperClass extends Class.Constructor>(SuperClass: TSuperClass) => class extends SuperClass implements B {
  b: number;
  constructor(...args: any[]) {
    super(...args);
    this.b = 2
  }
  get_b(): number {
    return this.b;
  }
};
let AB = BMixin(A);
let ab = new AB(3)
interface C {
  c: number;
  get_c: () => number;
}
let CMixin: Mixin<Class.Constructor<C>> = SuperClass => class extends SuperClass implements C {
  c = 3;
  get_c(): number {
    return this.c;
  }
};
interface D {
  d: number;
  get_d: () => number;
}
let DMixin = new Mixin<Class.Constructor<D>>(SuperClass => class extends SuperClass implements D {
  d = 4;
  get_d(): number {
    return this.d;
  }
});
let EMixin = new Mixin_(SuperClass => class E extends SuperClass {
  e = 5;
  get_e(): number {
    return this.e;
  }
});

let yu = (
  apply(A)
  (apply_(BMixin))
  (apply_(CMixin))
  (apply_(DMixin))
  (apply_(EMixin))
  (_ => _)
);
let tty = new yu(3);
console.log({tty});

class A0 extends new MixinBuilder(A).with(BMixin, CMixin) {}
class A1 extends mix(A).with(BMixin, CMixin, DMixin) {}
let a1 = new A1(33);

console.log({
  a: a1.a,
  b: a1.get_b(),
  c: a1.get_c(),
  d: a1.get_d(),
})

export {
  Class,
  Mixin,
  Mixin_,
  MixinBuilder,
  C,
}