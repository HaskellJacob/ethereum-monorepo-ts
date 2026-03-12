let create: <T>(_: T) => T = (
  _ => _
);

let create_: <T>() => <U extends T>(_: U) => U = (
  () => _ => _
);

let Number = <T extends number>(_: T): T => _;

let String = <T extends string>(_: T): T => _;

let Bool = <T extends boolean>(_: T): T => _;

let Tuple = <T extends any[]>(..._: T): T => _;

let placeholder: <T>(_?: any) => T = (
	_ => _
);

/*
let apply: <T>(t: T) => <U>(f: (t: T) => U) => U = (
	t => f => f(t)
);
*/
let apply: <T = void>(t?: T) => <U>(f: (t: T) => U) => U = (
	t => f => f(t!)
);
let apply_: <A, B>(f: (a: A) => B) => (a: A) => <C>(g: (b: B) => C) => C = (
  f => a => apply(f(a))
);

interface X<A> {
	(x: X<A>): A;
}

let define: <T>(f: (define: () => T) => T) => T = (
  <T>(f: (define: () => T) => T) => (
    (x => x(x))(
      create<X<T>>(x => f(() => x(x)))
    )
  )
);

let swap: <T>() => <TValues extends {[K in string]: T}>(values: TValues) => TValues = (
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

let pick: <TJson, TKey extends keyof TJson>(json: TJson, ...keys: TKey[]) => {[K in TKey]: TJson[K]} = (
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

let tryCatch: <A, B, C, D = any>(onTry: () => [value: A][0], onSucceed: (value: A) => B, onFail: (err: D) => C) => B | C;
tryCatch = <A, B, C>(onTry: () => [value: A][0], onSucceed: (value: A) => B, onFail: (err: any) => C) => {
  let value: A = placeholder();
  let err = placeholder<any>();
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
  create,
  create_,
  Number,
  String,
  Bool,
  Tuple,
  placeholder,
  apply,
  apply_,
  X,
  define,
  swap,
  pick,
  tryCatch,
}