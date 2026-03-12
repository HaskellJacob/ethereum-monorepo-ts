import * as $ from 'lib/$0'
import * as T from 'lib/type'

declare namespace Iterator {
  type Maybe<T0> = T0 | Iterator<T0>;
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
    (acc: T0): Iterator.Maybe<T0>;
  }
  interface Generator<TArgs extends T.Any[], TState, TAcc> {
    (..._: [...TArgs, [state: TState][0]?, [acc: TAcc][0]?, [cont: Iterator.Cont<TAcc>][0]?, [brk: T.Bool][0]?]): Iterator<TAcc>;
  }
}
class Iterator<T0> {
  private thunk: () => Iterator.Maybe<T0>;
  value: T0;
  shouldSkip: T.Bool;
  constructor(thunk: () => Iterator.Maybe<T0>, value: T0) {
    this.thunk = thunk;
    this.value = value;
    this.shouldSkip = false;
  }
  skip():
  Iterator<T0> {
    this.shouldSkip = true;
    return this;
  }
  transplant(next: Iterator<T0>):
  void {
    this.thunk = next.thunk;
    this.value = next.value;
    this.shouldSkip = next.shouldSkip;
  }
  begin():
  Iterator.Maybe<T0> {
    return this;
  }
  evaluate():
  Iterator.Maybe<T0> {
    let iterator = this.thunk();
    while (iterator instanceof Iterator && iterator.shouldSkip) {
      iterator = iterator.thunk();
    }
    return iterator;
  }
  next = this.evaluate;
  evaluateAll(args: {
    resolve: Iterator.Resolve<T0>;
    reject: Iterator.Reject;
    onNext: (next: Iterator.Next, reject: Iterator.Reject, value: T0) => void;
    onResolve: (resolve: Iterator.Resolve, reject: Iterator.Reject, value: T0) => void;
  }):
  void {
    let {resolve, reject, onNext, onResolve} = args;
    ;(function loop(iterator) {
      try {
        if (iterator instanceof Iterator) {
          let {value} = iterator;
          onNext(() => loop(iterator.next()), reject, value);
        } else {
          let value = iterator;
          onResolve(() => resolve(value), reject, value);
        }
      } catch (err) {
        reject(err);
      }
    })(this.begin());
  }
  end = this.evaluateAll;
  static Y = (
    <XX extends (...y: T.Any[]) => Iterator<T.Any>>(Gen: $.Y.Gen<XX>):
    XX =>
    $.Y(Gen)
  );
  static Generator = this.Y;
}

export {Iterator}
export default Iterator