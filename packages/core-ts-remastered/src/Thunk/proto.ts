import * as $ from 'lib/$0'
import * as T from 'lib/type'

declare namespace Thunk {
  type Maybe<T0> = T0 | Thunk<T0>;
  interface Resolve<T0 = void> {
    (value: T0): void;
  }
  interface Reject {
    (reason: T.Any): void;
  }
  interface Next {
    (): void;
  }
  interface Cont<T0> {
    (acc: T0): Thunk.Maybe<T0>;
  }
  interface Generator<TArgs extends T.Any[], TState, TAcc> {
    (..._: [...TArgs, [state: TState][0]?, [acc: TAcc][0]?, [cont: Thunk.Cont<TAcc>][0]?, [brk: T.Bool][0]?]): Thunk<TAcc>;
  }
}
class Thunk<T0> {
  private thunk: () => Thunk.Maybe<T0>;
  constructor(thunk: () => Thunk.Maybe<T0>) {
    this.thunk = thunk;
  }
  begin():
  Thunk.Maybe<T0> {
    return this;
  }
  evaluate():
  Thunk.Maybe<T0> {
    return this.thunk();
  }
  next = this.evaluate;
  evaluateAll(args: {
    resolve: Thunk.Resolve<T0>;
    reject: Thunk.Reject;
    onNext: (next: Thunk.Next, reject: Thunk.Reject) => void;
    onResolve: (resolve: Thunk.Resolve, reject: Thunk.Reject, value: T0) => void;
  }):
  void {
    let {resolve, reject, onNext, onResolve} = args;
    let thunk = this.begin();
    ;(function loop() {
      try {
        if (thunk instanceof Thunk) {
          thunk = thunk.next();
          onNext(loop, reject);
        } else {
          let value = thunk;
          onResolve(() => resolve(value), reject, value);
        }
      } catch (err) {
        reject(err);
      }
    })();
  }
  end = this.evaluateAll;
  static Y = (
    <XX extends (...y: T.Any[]) => Thunk<T.Any>>(Gen: $.Y.Gen<XX>):
    XX =>
    $.Y(Gen)
  );
  static Generator = this.Y;
}

export {Thunk}
export default Thunk