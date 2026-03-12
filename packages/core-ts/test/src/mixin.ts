import {
  $Class,
  $Interface,
  $Mixin,
} from 'lib'

interface A {
  a: number;
}
interface B extends A {
  b: number;
}
interface C {
  c: number;
}
let CMixin = new $Mixin<C, A>(
  new $Class(function (this) {
    this.c = this.a * 2;
  })
);
let A = new $Class(function (this: A) {
  this.a = 3;
})
let B = (
  $Class.extend(A)(
    new $Class(function (this: B, text: string) {
      this.b = 2;
      console.log(text);
    })
  )(() => [])
);
let BC = CMixin(B);

let bc = new BC('msg');
console.log(bc);