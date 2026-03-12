import * as T from '@jacob-haskell-curry/core/type'
import * as $ from '@jacob-haskell-curry/core/$'
import {Any} from '@jacob-haskell-curry/core/Middleware/proto/Any'
import {All} from '@jacob-haskell-curry/core/Middleware/proto/All'

declare namespace Middleware {
  interface Function<T0, T1> {
    (store: T0, resolve: (store: T1) => void, reject: (reasons: T.Any[]) => void): void;
  }
}
interface Middleware<T0 = T.Any, T1 = T0> {}
class Middleware<T0, T1> {
  fn: Middleware.Function<T0, T1>;
  constructor(fn: Middleware.Function<T0, T1>) {
    this.fn = fn;
  }
  static Any = Any(Middleware);
  static All = All(Middleware);
}

export {Middleware}

function test_0() {
  class A<T extends T.Int> extends Middleware<{}, {a: T}> {
    constructor(a: T) {
      super((store, resolve, reject) => {
        if (a % 2 == 0) {
          resolve({...store, a});
        } else {
          reject([`odd ${a}`]);
        }
      });
    }
  }
  
  let e = Middleware.Any(new A(3), new A(41), new A(141));
  e.fn({}, store => console.log({store}), reaons => console.log({reaons}))
}

function test_1() {
  let m0 = new Middleware<{}, {a: T.Int}>((store, resolve, reject) => {
    resolve({...store, a: 33});
  });
  let m1 = new Middleware<{a: T.Int}, {a: T.Int, b: T.Int}>((store, resolve, reject) => {
    resolve({...store, a: 33, b: store.a * 2});
  });
  let m = Middleware.All(m0, m1);
  m.fn({}, store => console.log({store}), reaons => console.log({reaons}))
}

test_1();