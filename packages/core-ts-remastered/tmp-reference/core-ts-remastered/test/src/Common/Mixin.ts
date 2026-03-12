import * as C from 'lib/Common'
import * as U from 'lib/Util'

;(function () {
  interface O {o:-1}
  let O: C.Class<O, [o:string]> = U.placeholder();
  interface A {a:0}
  let A: C.Mixin<C.Class<A>, never> = U.placeholder();
  interface B {b:1}
  let B: C.Mixin<C.Class<B>, C.Class<A>> = U.placeholder();
  interface C {c:2}
  let C0: C.Mixin<C.Class<C>, C.Class<A> | C.Class<B>> = U.placeholder();
  interface D {d:3}
  let D: C.Mixin<C.Class<D>, C.Class<A> | C.Class<B>> = U.placeholder();

  let M = C.mix(O).with(A).with(B).with(C0, D).Class();
});

;(function () {
  interface C0 {
    a: string;
  }
  let C0 = new C.Class(function (this: C0, a: string) {
    this.a = a;
  });
  interface C1 {
    b: number;
    get_b: (this: C1) => number;
  }
  let C1 =new C.Mixin<C.Class<C1>, never>((SuperClass, enhanceThis) => {
    let C1 = new C.Class<C1>(function (this) {
      this.b = 2;
    });
    C1.prototype.get_b = function (this) {
      return this.b;
    };
    return C1;
  });
  interface C2 {
    c: string;
    get_c: (this: C2) => string;
  }
  let C2 = new C.Mixin<C.Class<C2>, C.Class<C1>>((SuperClass, enhanceThis) => {
    let C2 = new C.Class<C2>(function (this) {
      this.c = '3';
    });
    C2.prototype.get_c = function (this) {
      let instance = enhanceThis(this);
      return `b=${instance.get_b()},c=${this.c}`;
    };
    return C2;
  }, (SuperClass, ThisClass) => {
    ThisClass.prototype.get_b = function (this) {
      return new C.Fn(SuperClass.prototype.get_b).call(this) + 100;
    };
    return ThisClass;
  });

  let C012 = (
    U.apply(C0)
    (U.apply_(_ => C1(_)))
    (U.apply_(_ => C2(_)))
    (_ => _)
  );
  let a0 = new C012('d');
  console.log(a0);
  console.log(a0.get_b());
  console.log(a0.get_c());

  let C012_ = C.mix(C0).with(C1).with(C2).Class();
  a0 = new C012_('yo');
  a0.b = 102;
  console.log(a0);
  console.log(a0.get_b());
  console.log(a0.get_c());
})();