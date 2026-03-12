import * as $ from 'lib/$0'
import * as T from 'lib/type'

interface ThunkInternalKeys {
  readonly thunk: unique symbol;
}
const ThunkInternalKeys = {
  thunk: Symbol(),
} as ThunkInternalKeys;
let _ = ThunkInternalKeys;

declare namespace Thunk {
  type Maybe<T0> = Thunk<T0> | T0;
  interface Cont<T0> {
    (acc: T0): Thunk.Maybe<T0>;
  }
}
class Thunk<T0> {
  [_.thunk]: () => Thunk.Maybe<T0>;
  constructor(thunk: () => Thunk.Maybe<T0>) {
    this[_.thunk] = thunk;
  }
  begin = (
    ():
    Thunk.Maybe<T0> =>
    this
  );
  evaluate = (
    ():
    Thunk.Maybe<T0> => {
      return this[_.thunk]();
    }
  );
  evaluateAll = (
    (resolve: (_: T0) => void,
      reject: (_: T.Any) => void,
      onNext: (next: () => void, reject: (_: T.Any) => void) => void,
      onResolve: (resolve: () => void, value: T0, reject: (_: T.Any) => void) => void):
    void => {
      let thunk = this.begin();
      ;(function loop() {
        try {
          if (thunk instanceof Thunk) {
            thunk = thunk.next();
            onNext(loop, reject);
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
    <XX extends (...y: T.Any[]) => Thunk<T.Any>>(Gen: $.Y.Gen<XX>):
    XX =>
    $.Y(Gen)
  );
  static cont = (
    <TAcc>(acc: TAcc):
    T.Function.Ret<Thunk.Cont<TAcc>> =>
    acc
  );
}

let SumThunk = Thunk.Y<(n: T.Int, i?: T.Int, acc?: T.Int, cont?: Thunk.Cont<T.Int>, brk?: T.Bool) => Thunk<T.Int>>(
  SumThunk => (n, i = 0, acc = 0, cont = _ => _, brk = false) => (
    (brk) ?
    new Thunk(() => cont(acc)) :
    (n < i) ?
    new Thunk(() => SumThunk(n, i, acc, cont, true)) :
    (
      console.log({i, acc: acc + i}),
      new Thunk(() => SumThunk(n, i + 1, acc + i, cont))
    )
  )
);

function test_0() {
  new Promise<T.Int>((resolve, reject) => {
    ;(function loop(thunk = SumThunk(100).begin()) {
      try {
        if (thunk instanceof Thunk) {
          thunk = thunk.next();
          console.log('-------------');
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
    SumThunk(100).end(
      resolve,
      reject,
      (next, reject) => {
        console.log('-------------');
        new Promise(r => setTimeout(r, 1e2))
          .then(next, reject);
      },
      (resolve, value, reject) => {
        console.log({value});
        resolve();
      }
    )
  })
    .then(thunk => console.log({thunk}))
    .catch(console.error);
}

export {Thunk}
export default Thunk;