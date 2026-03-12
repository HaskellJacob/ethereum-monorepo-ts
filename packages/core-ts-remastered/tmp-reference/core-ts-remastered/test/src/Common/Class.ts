import {Class} from 'lib/Common/Class'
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
  b: number;
  get_b: (this: A1) => number;
}
interface A2 {
  c: number;
  get_c: (this: A2) => number;
}
interface A3 extends A1 {
  d: number;
  get_d: (this: A3) => number;
}
interface A4 {
  e: number;
  get_e: (this: A4) => number;
}

let A1 = new Class(function (this: A1, b: number) {
  console.log(`instance ${identifyInstance(this)} calls A1`);
  this.b = b;
});
A1.prototype.get_b = function (this) {
  return this.b;
};
let A2 = new Class(function (this: A2, c: number) {
  console.log(`instance ${identifyInstance(this)} calls A2`);
  this.c = c;
});
A2.prototype.get_c = function (this) {
  return this.c;
};
let A3 = Class.extend(A1)((A1) => (
  new Class(function (this: A3, b: number, d: number) {
    new Fn(A1).apply(this, [b]);
    console.log(`instance ${identifyInstance(this)} calls A3`);
    this.d = d;
  })
));
A3.prototype.get_d = function (this) {
  return this.d;
};
let A4 = new Class(function (this: A4, e: number) {
  console.log(`instance ${identifyInstance(this)} calls A4`);
  this.e = e;
});
A4.prototype.get_e = function (this) {
  return this.e;
};
let A0 = Class.extend(A1, A2)((A1, A2) => (
  new Class(function (this: A0, a: number, b: number, c: number) {
    new Fn(A1).apply(this, [b]);
    new Fn(A2).apply(this, [c]);
    console.log(`instance ${identifyInstance(this)} calls A0`);
    this.a = a;
  })
));
A0.prototype.get_a = function (this) {
  return this.a;
};

let a0 = new A0(1, 2, 3);

console.log({a0});
console.log({
  a: a0.get_a(),
  b: a0.get_b(),
  c: a0.get_c(),
});


let A0_ = A0.extend(A3, A4)(() => [-1, 7], () => [8]);
let A1_ = A0_.extend(A1, A2)(() => [14], () => [16]);
let a0_ = new A0_(2, 4, 6);
console.log({a0_});
console.log({
  a: a0_.get_a(),
  b: a0_.get_b(),
  c: a0_.get_c(),
  d: a0_.get_d(),
  e: a0_.get_e(),
});
let a1_ = new A1_(2, 4, 6);
console.log({a1_});
console.log({
  a: a1_.get_a(),
  b: a1_.get_b(),
  c: a1_.get_c(),
  d: a1_.get_d(),
  e: a1_.get_e(),
});

//
let _ = (
  Class.mixin(
    Class.mixin(
      A1, 
      A2
    )(
      A0
    ), 
    Class.mixin(
      A1
    )(
      A3
    )
  )
)(A0_)