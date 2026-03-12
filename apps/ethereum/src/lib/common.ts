let newTuple: <T extends any[]>(..._: T) => T;
newTuple = (..._) => _;
let newTuple_0: <U = any>() => <T extends U[]>(..._: T) => T;
newTuple_0 = () => (..._) => _;

let newString: <T extends string>(_: T) => T;
newString = _ => _;

let newNumber: <T extends number>(_: T) => T;
newNumber = _ => _;

let extend: <T = any>() => <U extends T>(_: U) => U;
extend = () => _ => _;

export {
  newTuple,
  newTuple_0,
  newString,
  newNumber,
  extend,
}