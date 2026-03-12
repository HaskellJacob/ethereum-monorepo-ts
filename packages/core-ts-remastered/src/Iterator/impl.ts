import * as T from '@jacob-haskell-curry/core/type'
import * as $ from 'lib/$1'
import {CallMethod, callMethod} from 'lib/data-structure/common'

interface IteratorInternalKeys {
  readonly Iterator: unique symbol;
  readonly thunk: unique symbol;
}
const IteratorInternalKeys = {
  Iterator: Symbol(),
  thunk: Symbol(),
} as IteratorInternalKeys;
let _ = IteratorInternalKeys;
type _ = typeof _;

declare namespace Iterator {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Iterator extends Iterator.Kind, T0> = KindToHKT<T0>[Iterator];
  namespace HKT {
    type Maybe<Iterator extends Iterator.Kind, T0> = T0 | HKT<Iterator, T0>;
    interface Resolve<T0 = void> {
      (value: T0): void;
    }
    interface Reject {
      (reason: T.Any): void;
    }
    interface Next {
      (): void;
    }
    interface Cont<Iterator extends Iterator.Kind, T0> {
      (acc: T0): HKT.Maybe<Iterator, T0>;
    }
    interface Generator<Iterator extends Iterator.Kind, TArgs extends T.Any[], TState, TAcc> {
      (..._: [...TArgs, [state: TState][0]?, [acc: TAcc][0]?, [cont: HKT.Cont<Iterator, TAcc>][0]?, [brk: T.Bool][0]?]): HKT<Iterator, TAcc>;
    }
  }

  interface Template<
    Iterator extends Iterator.Kind,
    T0
  > extends
  Iterator.Template.Super<Iterator, T0>,
  Iterator.Template.Mixin<Iterator, T0> {}

  namespace Template {
    interface Mixin<
      Iterator extends Iterator.Kind,
      T0
    > {
      [_.Iterator]: true;
      [_.thunk]: () => Iterator.HKT.Maybe<Iterator, T0>;
      value: T0;
      shouldSkip: T.Bool;
      Iterator: 
        CallMethod<
          <TKey extends keyof Mixin<Iterator, T0>>(key: TKey) => Mixin<Iterator, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Iterator, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Iterator>};
      constructor: $.Class<HKT<Iterator, T0>>;
      newIterator: (thunk: () => HKT.Maybe<Iterator, T0>, value: T0) => HKT<Iterator, T0>;
      /** overridden */
      new: (thunk: () => HKT.Maybe<Iterator, T0>, value: T0) => HKT<Iterator, T0>;
      clone: () => HKT<Iterator, T0>;

      skip: () => HKT<Iterator, T0>;
      transplant: (next: HKT<Iterator, T0>) => void;
      begin: () => HKT.Maybe<Iterator, T0>;
      evaluate: () => HKT.Maybe<Iterator, T0>;
      next: this['evaluate'];
      evaluateAll: (
        (args: {
          resolve: HKT.Resolve<T0>;
          reject: HKT.Reject;
          onNext: (next: HKT.Next, reject: HKT.Reject, value: T0) => void;
          onResolve: (resolve: HKT.Resolve, reject: HKT.Reject, value: T0) => void;
        }) =>
        void
      );
      end: this['evaluateAll'];
    }
    interface Super<
      Iterator extends Iterator.Kind,
      T0
    > {
      ctorArgs: () => [thunk: () => HKT.Maybe<Iterator, T0>, value: T0];
    }
  }
  
  namespace HKT {
    interface Static<
      Iterator extends Iterator.Kind
    > {
      static: HKT.Static<Iterator>;
      ES6: HKT.Static<Iterator> & {
        new <T0>(thunk: () => HKT.Maybe<Iterator, T0>, value: T0): HKT<Iterator, T0>;
        <T0>(thunk: HKT.Maybe<Iterator, T0>, value: T0): void;
      };
      clone: () => Static<Iterator>['ES6'];
      is: (target: T.Any) => target is HKT<Iterator, T.Any>;
      hof: Iterator.HigherOrderFunctions;

      Y: <XX extends (...y: T.Any[]) => HKT<Iterator, T.Any>>(Gen: $.Y.Gen<XX>) => XX;
      Generator: this['Y'];
    }
    interface Constructor<
      Iterator extends Iterator.Kind
    > extends HKT.Static<Iterator> {
      <T0>(): 
      $.Class<HKT<Iterator, T0>, [thunk: () => HKT.Maybe<Iterator, T0>, value: T0]> &
      HKT.Static<Iterator>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'Iterator'> {}
  interface Constructor extends HKT.Constructor<'Iterator'> {}
  interface Class extends Constructor {
    Super: 
      <Iterator extends Iterator.Kind, T0>() => 
      $.Class<Iterator.Template.Super<Iterator, T0>, [thunk: () => HKT.Maybe<Iterator, T0>, value: T0]>;
  }
}
declare namespace Iterator {
  interface Cont<T0> extends HKT.Cont<'Iterator', T0> {}
  interface Generator<TArgs extends T.Any[], TState, TAcc> extends HKT.Generator<'Iterator', TArgs, TState, TAcc> {}
}

let IteratorMixin = (
  <Iterator extends Iterator.Kind, T0>() =>
  new $.Mixin<Iterator.Template.Mixin<Iterator, T0>, Iterator.Template.Super<Iterator, T0>>(
    new $.Class(function (this) {
      this[_.Iterator] = true;
      let [thunk, value] = this.ctorArgs();
      this[_.thunk] = thunk;
      this.value = value;
      this.shouldSkip = false;
    }),
    Iterator => {
      Iterator.prototype.Iterator = callMethod(Iterator, _) as typeof Iterator['prototype']['Iterator'];

      let Static = Iterator.prototype.Iterator.static;
      Static = Iterator.prototype.Iterator.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Iterator, T.Any> => 
        target !== undefined && target !== null && target[_.Iterator] === true
      );
      let isIterator = Static.is as Iterator.Static['is'];
      Static.Y = Gen => $.Y(Gen);
      Static.Generator = Static.Y;

      Iterator.prototype.new = function(this: HKT<'Iterator', T0>, thunk, value) {
        return newIterator(this, thunk, value) as HKT<Iterator, T0>;
      };
      Iterator.prototype.newIterator = function (this: HKT<'Iterator', T0>, thunk, value) {
        let Static = this.Iterator.static;
        return this.new(thunk, value) as HKT<Iterator, T0>;
      };
      Iterator.prototype.skip = function (this: HKT<'Iterator', T0>) {
        this.shouldSkip = true;
        return this;
      };
      Iterator.prototype.transplant = function (this: HKT<'Iterator', T0>, next) {
        this[_.thunk] = next[_.thunk];
        this.value = next.value;
        this.shouldSkip = next.shouldSkip;
      };
      Iterator.prototype.begin = function (this: HKT<'Iterator', T0>) {
        return this;
      };
      Iterator.prototype.evaluate = function (this: HKT<'Iterator', T0>) {
        let iterator = this[_.thunk]();
        while (isIterator(iterator) && iterator.shouldSkip) {
          iterator = iterator[_.thunk]();
        }
        return iterator;
      };
      Iterator.prototype.next = Iterator.prototype.evaluate;
      Iterator.prototype.evaluateAll = function (this: HKT<'Iterator', T0>, {resolve, reject, onNext, onResolve}) {
        ;(function loop(iterator) {
          try {
            if (isIterator(iterator)) {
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
      };
      Iterator.prototype.end = Iterator.prototype.evaluateAll;
      
      return Iterator;
    }
  )
);

let Iterator = (function (): Iterator.Class {
  let Iterator: Iterator.Class;
  Iterator = (
    <T0>() => {
      let Iterator:
        $.Class<HKT<'Iterator', T0>, [thunk: () => HKT.Maybe<'Iterator', T0>, value: T0]> &
        HKT.Static<'Iterator'> & 
        {hof: Iterator.HigherOrderFunctions};
      Iterator = (function (): $.Class<HKT<'Iterator', T0>, [thunk: () => HKT.Maybe<'Iterator', T0>, value: T0]> {
        return 0 ||
        $.applyL(IteratorSuper<'Iterator', T0>())
        ($.applyR(_ => IteratorMixin<'Iterator', T0>()(_)))
        (_ => _);
      })() as typeof Iterator;
      let cloneIterator = () => IteratorThunk<T0>();
      cloneIterator = () => {
        let NextIterator = IteratorThunk<T0>();
        let callMethod = NextIterator.prototype.Iterator;
        $.Class.clone(Iterator, NextIterator);
        NextIterator.prototype.Iterator = callMethod;
        return NextIterator;
      };
      Iterator.static = Iterator.prototype.Iterator.static;
      Iterator.static.static = Iterator.static;
      Iterator.static.ES6 = Iterator as typeof Iterator['ES6'];
      Iterator.static.clone = cloneIterator as typeof Iterator['clone'];
      Iterator.static.hof = {};
      $.initializeProperties(Iterator.static, Iterator);
      return Iterator;
    }
  ) as Iterator.Constructor as Iterator.Class;
  let IteratorThunk = Iterator;
  Iterator.Super = (
    <Iterator extends Iterator.Kind, T0>():
    $.Class<Iterator.Template.Super<Iterator, T0>, [thunk: () => HKT.Maybe<Iterator, T0>, value: T0]> =>
    $.applyL
    (new $.Class<Iterator.Template.Super<Iterator, T0>, [thunk: () => HKT.Maybe<Iterator, T0>, value: T0]>(
      function (this, thunk, value) {
        this.ctorArgs = () => [thunk, value];
      }
    ))
    ($.applyR(Super => {
      Super.prototype.ctorArgs = () => {throw new ReferenceError};
      return Super;
    }))
    (_ => _)
  );
  let IteratorSuper = Iterator.Super;
  
  let Static = Iterator().static;
  $.initializeProperties(Static, Iterator, 'ES6', 'clone', 'is', 'hof', 'static', 'Generator', 'Y');
  
  return Iterator;
})();

interface Iterator<T0 = T.Any> {}
interface Iterator<T0>
extends
Iterator.Template<'Iterator', T0> {}

export {Iterator, IteratorMixin}
export default Iterator;

import HKT = Iterator.HKT;
let newIterator = (
  <T0>(thisArg: HKT<'Iterator', T.Any>, thunk: () => HKT.Maybe<'Iterator', T0>, value: T0): 
  HKT<'Iterator', T0> => 
  new (thisArg.constructor/* || Iterator<T0>()*/)(thunk, value)
);

declare module '@jacob-haskell-curry/core/Iterator/impl' {
  namespace Iterator  {
    interface KindToHKT<T0> {
      'Iterator T0': Iterator<T0>;
      'Iterator': Iterator<T0>;
    }
  }
}