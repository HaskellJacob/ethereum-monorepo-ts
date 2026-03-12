import {Mixin, mix} from 'lib/Common/Mixin.legacy'
import {Class} from 'lib/Common/Class.legacy'
import {apply, apply_} from 'lib/Util/Common'
import {Fn} from 'lib/Common/Fn'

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
    return SuperClass.extend(B)(args => args);
  }
);;
BMixin = new Mixin<Class<B>>(SuperClass => {
  let B = new Class<B>(function (this, ...args) {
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

let ABC_ = mix(A).with(BMixin).with(CMixin).Class();
abc = new ABC_('lol');
abc.b = 102;
console.log(abc);
console.log(abc.get_b());
console.log(abc.get_c());