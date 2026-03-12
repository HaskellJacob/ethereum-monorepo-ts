let U = require('lib/Util');
let P = require('lib/Primitive');

;(function () {
  let f = a => a;
  for (let i = 0; i < 4; i++) {
    f = U.apply(f)(f => a => f([i, a]));
  }
  console.log(JSON.stringify(f(4),null,2));
  let g = a => a;
  for (let i = 0; i < 4; i++) {
    g = U.apply(g)(g => a => [i, g(a)]);
  }
  console.log(JSON.stringify(g(-1),null,2));
});

;(function () {
  let g = a => a;
  for (let i = 0; i < 4; i++) {
    g = U.apply(g)(g => a => ({[i]: i, ...g(a)}));
  }
  console.log(JSON.stringify(g({a:'b'}),null,2));
});

;(function () {
  class A {
    constructor(a) {this.a = a}
    f() {
      return this.a;
    }
    static clone = () => (
      U.apply(A)
      (A_Alias => (
        class A extends A_Alias {}
      ))
    )
  }
  class B {
    constructor(a) {
      this.a = a;
    }
    static clone() {
      let B_Alias = B;
      return class B extends B_Alias {}
    }
  }
  P.Object.deepMerge(B.prototype, A.prototype);
  console.log(B.clone().clone().prototype.f.apply(new B(121), []))
})();