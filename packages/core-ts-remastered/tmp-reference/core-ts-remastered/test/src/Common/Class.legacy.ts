import {Class} from 'lib/Common/Class.legacy'
import {Fn} from 'lib/Common/Fn'

let identifyInstance = (function () {
  let globalId = 0;
  let idsByInstance = new Map<any, number>();
  return (instance: any) => {
    let id = idsByInstance.get(instance);
    if (typeof id !== 'undefined') {
      return id;
    } else {
      idsByInstance.set(instance, id = globalId++);
      return id;
    }
  };
})();

interface A0 extends A1, A2 {
  a: number;
  get_a: (this: A0) => number;
}
interface A1 {
  b: 2;
  get_b: (this: A1) => number;
}
interface A2 {
  c: 3;
  get_c: (this: A2) => number;
}
interface A3 {
  d: 4;
  get_d: (this: A3) => number;
}
interface A4 {
  e: 5;
  get_e: (this: A4) => number;
}

let A1 = new Class(function (this: A1) {
  console.log(`instance ${identifyInstance(this)} calls A1`);
  this.b = 2;
});
A1.prototype.get_b = function (this) {
  return this.b;
};
let A2 = new Class(function (this: A2) {
  console.log(`instance ${identifyInstance(this)} calls A2`);
  this.c = 3;
});
A2.prototype.get_c = function (this) {
  return this.c;
};
let A3 = new Class(function (this: A3, d: 4) {
  console.log(`instance ${identifyInstance(this)} calls A3`);
  this.d = d;
});
A3.prototype.get_d = function (this) {
  return this.d;
};
let A4 = new Class(function (this: A4, e: 5) {
  console.log(`instance ${identifyInstance(this)} calls A4`);
  this.e = e;
});
A4.prototype.get_e = function (this) {
  return this.e;
};
let A0 = new Class(function (this: A0, a: number) {
  console.log(`instance ${identifyInstance(this)} calls A0`);
  new Fn(A1).apply(this, []);
  new Fn(A2).apply(this, []);
  this.a = a;
});
A0.prototype.get_a = function (this) {
  return this.a;
};
A0 = Class.extend(A1, A2)(A0);

//let A0_ = A0.extend_0(A3, A4)([4], [5]);
let A0_ = A0.extend(A3, A4)(() => [4], () => [5]).extend(A1, A2)(() => [], () => []);
let A1_ = A0_.extend(A1, A2)(() => [], () => []);

let a1 = new A0(1);
let a2 = new A0_(2);

a1.a = 11;
console.log({a0: a1});
console.log({
  a: a1.get_a(),
  b: a1.get_b(),
  c: a1.get_c(),
});
console.log({a0_: a2});
console.log({
  a: a2.get_a(),
  b: a2.get_b(),
  c: a2.get_c(),
  d: a2.get_d(),
  e: a2.get_e(),
});