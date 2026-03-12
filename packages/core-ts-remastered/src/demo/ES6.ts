import * as $ from 'lib/$'

interface A<T> {
  a: T;
  f: () => T;
  g: <U>(f: (a: T) => [u0: U][0], u1: U) => [u0: U, u1: U];
}
class A<T> {
  constructor(a: T) {
    this.a = a;
  }
}
let prototype = <T>() => {
  let prototype = {} as A<T>;
  prototype.f = function (this: A<T>) {
    return this.a;
  };
  prototype.g = function (this: A<T>, f, u1) {
    return [f(this.a), u1];
  }
  return prototype;
};
A.prototype = prototype();

//let B: (new <T>(a: T) => A<T>);
let B: {new <T>(a: T): A<T>; prototype: A<any>};
B = A;

class C<T> extends B<T> {
  constructor(as: T[], f: (a: T, b: T) => T, acc: T) {
    super(as.reduce((acc, a) => f(acc, a), acc));
  }
}

let a = new B(123);
a = new C([1, 3, 5], (a, b) => a * b, 1)
console.log(a.g(a => [a * 3], [3, 4]))