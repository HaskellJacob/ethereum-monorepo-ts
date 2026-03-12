import * as $ from 'lib/$0'
import * as T from 'lib/type'

interface IteratorInternalKeys {
  readonly thunk: unique symbol;
  readonly value: unique symbol;
  readonly shouldSkip: unique symbol;
}
const IteratorInternalKeys = {
  thunk: Symbol(),
  value: Symbol(),
  shouldSkip: Symbol(),
} as IteratorInternalKeys;
let _ = IteratorInternalKeys;

declare namespace Iterator {
  type Maybe<T0> = Iterator<T0> | T0;
  interface Cont<T0> {
    (acc: T0): Iterator.Maybe<T0>;
  }
}
class Iterator<T0> {
  [_.thunk]: () => Iterator.Maybe<T0>;
  [_.value]: T0;
  [_.shouldSkip]: T.Bool;
  constructor(
    thunk: () => Iterator.Maybe<T0>, 
    value: T0, 
    opts: {
      noop: T.Bool;
    } = {
      noop: false,
    }
  ) {
    this[_.thunk] = thunk;
    this[_.value] = value;
    this[_.shouldSkip] = opts.noop;
  }
  noop = (
    ():
    T.Bool =>
    this[_.shouldSkip]
  );
  transplant = (
    (next: Iterator<T0>):
    void => {
      this[_.thunk] = next[_.thunk];
      this[_.value] = next[_.value];
      this[_.shouldSkip] = next[_.shouldSkip];
    }
  );
  value = (
    ():
    T0 => {
      if (this[_.shouldSkip]) {
        let next = this.next();
        if (next instanceof Iterator) {
          this.transplant(next);
        } else {
          return next;
        }
      }
      return this[_.value];
    }
  );
  begin = (
    ():
    Iterator.Maybe<T0> =>
    this
  );
  evaluate = (
    ():
    Iterator.Maybe<T0> => {
      let thunk = this[_.thunk]();
      while (thunk instanceof Iterator && thunk[_.shouldSkip]) {
        thunk = thunk[_.thunk]();
      }
      return thunk;
    }
  );
  evaluateAll = (
    (resolve: (_: T0) => void,
      reject: (_: T.Any) => void,
      onNext: (next: () => void, value: T0, reject: (_: T.Any) => void) => void,
      onResolve: (resolve: () => void, value: T0, reject: (_: T.Any) => void) => void):
    void => {
      let thunk = this.begin();
      ;(function loop() {
        try {
          if (thunk instanceof Iterator) {
            let value = thunk.value();
            thunk = thunk.next();
            onNext(loop, value, reject);
          } else {
            $.applyL(thunk)(thunk => {
              onResolve(() => resolve(thunk), thunk, reject);
            });
          }
        } catch (err) {
          reject(err);
        }
      })();
    }
  );
  next = this.evaluate;
  end = this.evaluateAll;
  static Y = (
    <XX extends (...y: T.Any[]) => Iterator<T.Any>>(Gen: $.Y.Gen<XX>):
    XX =>
    $.Y(Gen)
  );
  static cont = (
    <TAcc>(acc: TAcc):
    T.Function.Ret<Iterator.Cont<TAcc>> =>
    acc
  );
}

let SumThunk = Iterator.Y<(n: T.Int, i?: T.Int, acc?: T.Int, cont?: Iterator.Cont<T.Int>, brk?: T.Bool) => Iterator<T.Int>>(
  SumThunk => (n, i = 0, acc = 0, cont = _ => _, brk = false) => (
    (brk) ?
    new Iterator(() => cont(acc), acc, {noop: true}) :
    (n < i) ?
    new Iterator(() => SumThunk(n, i, acc, cont, true), acc, {noop: true}) :
    new Iterator(() => SumThunk(n, i + 1, acc + i, cont), acc + i)
  )
);

function test_0() {
  new Promise<T.Int>((resolve, reject) => {
    ;(function loop(thunk = SumThunk(100).begin()) {
      try {
        if (thunk instanceof Iterator) {
          console.log('-------------');
          console.log({value: thunk.value});
          thunk = thunk.next();
          new Promise(r => setTimeout(r, 1e2))
            .then(
              () => loop(thunk),
              reject
            );
        } else {
          resolve(thunk);
        }
      } catch (err) {
        reject(err);
      }
    })();
  })
    .then(thunk => console.log({thunk}))
    .catch(console.error);
}

function test_1() {
  new Promise<T.Int>((resolve, reject) => {
    SumThunk(10).end(
      resolve,
      reject,
      (next, value, reject) => {
        console.log('-------------');
        console.log({value});
        new Promise(r => setTimeout(r, 1e2))
          .then(next, reject);
      },
      (resolve, value, reject) => {
        console.log({resolved: value});
        resolve();
      }
    )
  })
    .then(thunk => console.log({thunk}))
    .catch(console.error);
}

export {Iterator}
export default Iterator;