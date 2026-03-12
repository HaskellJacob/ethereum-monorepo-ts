import * as T from 'lib/type'

let $placeholder: <T>(_?: any) => T;
$placeholder = _ => _;

let $create: <T>(_: T) => T;
$create = _ => _;

let $create_: <T>() => <U extends T>(_: U) => U;
$create_ = () => _ => _;

let $applyL: <T = void>(t?: T) => <U>(f: (t: T) => U) => U;
$applyL = t => f => f(t!);

let $applyR: <A, B>(f: (a: A) => B) => (a: A) => <C>(g: (b: B) => C) => C;
$applyR = f => a => $applyL(f(a));

interface $X<A> {
	(x: $X<A>): A;
}

let $define: <T>(f: ($define: () => T) => T) => T;
$define = (
  <T>(f: ($define: () => T) => T) => (
    (x => x(x))(
      $create<$X<T>>(x => f(() => x(x)))
    )
  )
);

let $call: <TThis, TMethod extends T.Fn>(thisArg: TThis, method: (thisArg: TThis) => TMethod) => TMethod;
$call = (
  <TThis, TMethod extends T.Fn>(thisArg: TThis, method: (thisArg: TThis) => TMethod) => 
  ((...args) => {
    let fn = method(thisArg);
    return fn.apply(thisArg, args);
  }) as TMethod
);

/**
 * Downcasting means the typecasting of a parent object to a child object. Downcasting cannot be implicit.
 */
let $downcast: <T, U extends T>(_: T) => U;
$downcast = <T, U extends T>(_: T) => _ as U;

/**
 * Upcasting is the typecasting of a child object to a parent object. Upcasting can be done implicitly
 */
let $upcast: <U, T extends U>(_: T) => U;
$upcast = <U, T extends U>(_: T) => _ as U;

let $cast = $downcast;

let $swap: <T>() => <TValues extends {[K in string]: T}>(values: TValues) => TValues = (
  <T>() => <TValues extends {[K in string]: T}>(values: TValues) => {
    let prevKey: Extract<keyof TValues, string> | null = null;
    for (let key in values) {
      if (prevKey !== null) {
        let tmp = values[prevKey];
        values[prevKey] = values[key];
        values[key] = tmp;
      }
      prevKey = key;
    }
    return values;
  }
);

let $pick: <TJson, TKey extends keyof TJson>(json: TJson, ...keys: TKey[]) => {[K in TKey]: TJson[K]} = (
  (json, ...keys) => {
    type TJson = typeof json;
    type TKey = (typeof keys)[number];
    let newJson = {} as {[K in TKey]: TJson[K]};
    keys.forEach(key => {
      newJson[key] = json[key];
    });
    return newJson;
  }
);

let $tryCatch: <A, B, C, D = any>(onTry: () => [value: A][0], onSucceed: (value: A) => B, onFail: (err: D) => C) => B | C;
$tryCatch = <A, B, C>(onTry: () => [value: A][0], onSucceed: (value: A) => B, onFail: (err: any) => C) => {
  let value: A = $placeholder();
  let err = $placeholder<any>();
  let didFail = false;
  try {
    value = onTry();
  } catch (e) {
    didFail = true;
    err = e;
  }
  if (didFail) {
    return onFail(err);
  }
  return onSucceed(value);
};

export {
  $placeholder,
  $create,
  $create_,
  $applyL,
  $applyR,
  $X,
  $define,
  $call,
  $cast,
  $upcast,
  $downcast,
  $pick,
  $tryCatch,
}