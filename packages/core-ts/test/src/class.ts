import {
  $Class,
  $Fn,
  $applyL,
  $applyR,
  
} from 'lib'

interface A {
  a: number;
  queryA: (this: A) => number;
}
interface B extends A {
  b: string;
  queryB: (this: B) => string;
}
interface C extends A {
  c: number[];
  queryC: (this: C) => number[];
}
interface D extends B, C {}

let A = new $Class(function (this: A, a: number) {
  console.log('A');
  this.a = a;
});
A.prototype.queryA = function (this) {
  return this.a;
};
let B =
  $Class.extend(A)(
    new $Class(function (this: B, a: number, b: string) {
      console.log('B');
      this.b = b;
    })
  )(([a]) => [a]);
B.prototype.queryB = function (this) {
  return this.b;
};
let C = 
  $Class.extend(A)(
    new $Class(function (this: C, a: number, c: number[]) {
      console.log('C');
      this.c = c;
    })
  )(([a]) => [a]);
C.prototype.queryC = function (this) {
  return this.c;
};
let D = 
  $Class.extend(B, C)(
    new $Class(function (this: D, a: number, b: string, c: number[]) {
      console.log('D');
    })
  )(([a, b, c]) => [a, b], ([a, b, c]) => [a, c]);
D.prototype.queryA = $Class.override(D.prototype.queryA)($super => (
  function (this) {
    return new $Fn($super).call(this) * 5;
  }
));

let d = new D(1, 'a', [123]);
console.log(d);
console.log(d.queryA());
console.log(d.queryB());
console.log(d.queryC());