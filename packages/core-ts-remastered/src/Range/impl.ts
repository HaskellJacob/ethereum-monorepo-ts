import * as T from 'lib/type'
import * as TG from 'lib/type-guard'
import * as $ from 'lib/$1'
import {CallMethod, callMethod} from 'lib/data-structure/common'

interface RangeInternalKeys {
  readonly Range: unique symbol;
  readonly lt: unique symbol;
  readonly gt: unique symbol;
  readonly add: unique symbol;
}
const RangeInternalKeys = {
  Range: Symbol(),
  lt: Symbol(),
  gt: Symbol(),
  add: Symbol(),
} as RangeInternalKeys;
let _ = RangeInternalKeys;
type _ = typeof _;

declare namespace Range {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Range extends Range.Kind, T0> = KindToHKT<T0>[Range];

  interface Template<
    Range extends Range.Kind,
    T0
  > extends
  Range.Template.Super<Range, T0>,
  Range.Template.Mixin<Range, T0> {}

  namespace Template {
    interface Mixin<
      Range extends Range.Kind,
      T0
    > {
      [_.Range]: true;
      [_.lt]: (value0: T0, value: T0) => T.Bool;
      [_.gt]: (value0: T0, value: T0) => T.Bool;
      [_.add]: (value0: T0, value: T0) => T0;
      Range: 
        CallMethod<
          <TKey extends keyof Mixin<Range, T0>>(key: TKey) => Mixin<Range, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Range, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Range, T0>};
      constructor: $.Class<HKT<Range, T0>>;
      newRange: (min?: T0, max?: T0) => HKT<Range, T0>;
      /** overridden */
      new: (min?: T0, max?: T0) => HKT<Range, T0>;
      clone: () => HKT<Range, T0>;

      min?: T0;
      max?: T0;
      middleware: (value: T0) => T0;

      lt: (value: T0) => T.Bool;
      gt: (value: T0) => T.Bool;
      contain: (value: T0) => T.Bool;
      offset: (value: T0) => HKT<Range, T0>;
      setMin: (min?: T0) => HKT<Range, T0>;
      setMax: (max?: T0) => HKT<Range, T0>;
      toString: () => T.String;
    }
    interface Super<
      Range extends Range.Kind,
      T0
    > {
      ctorArgs: () => [min?: T0, max?: T0];
    }
  }

  namespace HKT {
    interface Static<
      Range extends Range.Kind,
      T0
    > {
      static: HKT.Static<Range, T0>;
      ES6: HKT.Static<Range, T0> & {
        new <T0>(min?: T0, max?: T0): HKT<Range, T0>;
        <T0>(min?: T0, max?: T0): void;
      };
      clone: () => Static<Range, T0>['ES6'];
      is: (target: T.Any) => target is HKT<Range, T.Any>;
      hof: Range.HigherOrderFunctions;

      lt: (value0: T0, value1: T0) => T.Bool;
      gt: (value0: T0, value1: T0) => T.Bool;
      add: (value0: T0, value1: T0) => T0;
    }
    interface Constructor<
      Range extends Range.Kind
    > extends HKT.Static<Range, T.Any> {
      <T0>(): 
      $.Class<HKT<Range, T0>, [min?: T0, max?: T0]> &
      HKT.Static<Range, T0>;
    }
  }
  interface HigherOrderFunctions {
    offset: (
      <T0>(value: T0) => 
      <TRange extends $.Class<HKT<Range.Kind, T0>>>(Range: TRange) => TRange
    );
  }
  interface Static extends HKT.Static<'Range', T.Any> {}
  interface Constructor extends HKT.Constructor<'Range'> {}
  interface Class extends Constructor {
    Super: 
      <Range extends Range.Kind, T0>() => 
      $.Class<Range.Template.Super<Range, T0>, [min?: T0, max?: T0]>;
  }
}

let RangeMixin = (
  <Range extends Range.Kind, T0>() =>
  new $.Mixin<Range.Template.Mixin<Range, T0>, Range.Template.Super<Range, T0>>(
    new $.Class(function (this) {
      let [min, max] = this.ctorArgs();
      this[_.Range] = true;
      this.min = TG.Undefined().guard(min) ? min : this.middleware(min);
      this.max = TG.Undefined().guard(max) ? max : this.middleware(max);
    }),
    Range => {
      Range.prototype.Range = callMethod(Range, _) as typeof Range['prototype']['Range'];

      let Static = Range.prototype.Range.static;
      Static = Range.prototype.Range.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Range, T.Any> => 
        target !== undefined && target !== null && target[_.Range] === true
      );
      let isRange = Static.is as Range.Static['is'];
      Static.lt = (value0, value1) => {throw new $.Error.AbstractMethod};
      Static.gt = (value0, value1) => (
        Static.lt(value1, value0)
      );
      Static.add = (value0, value1) => {throw new $.Error.AbstractMethod};
      Static.hof = {
        offset: (
          <T0>(valueOffset: T0) =>
          <TRange extends $.Class<HKT<Range.Kind, T0>>>(Range: TRange):
           TRange =>
          $.Class.override(Range.clone() as $.Class<HKT<'Range', T0>>, 'middleware')
          (middleware => function (this: HKT<'Range', T0>, value) {
            return this[_.add](new $.Function(middleware).call(this, value), valueOffset);
          }) as typeof Range
        )
      };

      Range.prototype.new = function(this: HKT<'Range', T0>, min, max) {
        return newRange(this, min, max) as HKT<Range, T0>;
      };
      Range.prototype.newRange = function (this: HKT<'Range', T0>, min, max) {
        let Static = this.Range.static;
        return this.new(min, max) as HKT<Range, T0>;
      };
      Range.prototype[_.lt] = function (this: HKT<'Range', T0>, value0, value1) {
        return Static.lt(value0, value1);
      };
      Range.prototype[_.gt] = function (this: HKT<'Range', T0>, value0, value1) {
        return Static.gt(value0, value1);
      };
      Range.prototype[_.add] = function (this: HKT<'Range', T0>, value0, value1) {
        return Static.add(value0, value1);
      };
      
      Range.prototype.middleware = value => value;
      Range.prototype.lt = function (this: HKT<'Range', T0>, value) {
        let maxValue = this.max;
        return 0 ||
        !TG.Undefined().guard(maxValue) && (this[_.lt](maxValue, value));
      };
      Range.prototype.gt = function (this: HKT<'Range', T0>, value) {
        let minValue = this.min;
        return 0 ||
        !TG.Undefined().guard(minValue) && (this[_.gt](minValue, value));
      };
      Range.prototype.contain = function (this: HKT<'Range', T0>, value) {
        let minValue = this.min;
        let maxValue = this.max;
        return 0 ||
        (TG.Undefined().guard(minValue) || (this[_.lt](minValue, value))) &&
        (TG.Undefined().guard(maxValue) || (this[_.gt](maxValue, value)));
      };
      Range.prototype.offset = function (this: HKT<'Range', T0>, value) {
        let {min, max} = this;
        return this.newRange(
          TG.Undefined().guard(min) ? min : this[_.add](min, value), 
          TG.Undefined().guard(max) ? max : this[_.add](max, value)
        ) as HKT<Range, T0>;
      };
      Range.prototype.setMin = function (this: HKT<'Range', T0>, min) {
        this.min = min;
        return this as HKT<Range, T0>;
      };
      Range.prototype.setMax = function (this: HKT<'Range', T0>, max) {
        this.max = max;
        return this as HKT<Range, T0>;
      };
      Range.prototype.toString = function (this: HKT<'Range', T0>) {
        return `["${this.min}", "${this.max}"]`;
      };
      
      return Range;
    }
  )
);

let Range = (function (): Range.Class {
  let Range: Range.Class;
  Range = (
    <T0>() => {
      let Range:
        $.Class<HKT<'Range', T0>, [min?: T0, max?: T0]> &
        HKT.Static<'Range', T0> & 
        {hof: Range.HigherOrderFunctions};
      Range = (function (): $.Class<HKT<'Range', T0>, [min?: T0, max?: T0]> {
        return 0 ||
        $.applyL(RangeSuper<'Range', T0>())
        ($.applyR(_ => RangeMixin<'Range', T0>()(_)))
        (_ => _);
      })() as typeof Range;
      let cloneRange = () => RangeThunk<T0>();
      cloneRange = () => {
        let NextRange = RangeThunk<T0>();
        let callMethod = NextRange.prototype.Range;
        $.Class.clone(Range, NextRange);
        NextRange.prototype.Range = callMethod;
        return NextRange;
      };
      Range.static = Range.prototype.Range.static;
      Range.static.static = Range.static;
      Range.static.ES6 = Range as typeof Range['ES6'];
      Range.static.clone = cloneRange as typeof Range['clone'];
      $.initializeProperties(Range.static, Range);
      return Range;
    }
  ) as Range.Constructor as Range.Class;
  let RangeThunk = Range;
  Range.Super = (
    <Range extends Range.Kind, T0>():
    $.Class<Range.Template.Super<Range, T0>, [min?: T0, max?: T0]> =>
    $.applyL
    (new $.Class<Range.Template.Super<Range, T0>, [min?: T0, max?: T0]>(
      function (this, min, max) {
        this.ctorArgs = () => [min, max];
      }
    ))
    ($.applyR(Super => {
      Super.prototype.ctorArgs = () => {throw new ReferenceError};
      return Super;
    }))
    (_ => _)
  );
  let RangeSuper = Range.Super;
  
  let Static = Range().static;
  $.initializeProperties(Static, Range, 'ES6', 'clone', 'is', 'hof', 'static');
  
  return Range;
})();

interface Range<T0 = T.Any> {}
interface Range<T0>
extends
Range.Template<'Range', T0> {}

export {Range, RangeMixin}
export default Range;

import HKT = Range.HKT;
let newRange = (
  <T0>(thisArg: HKT<'Range', T.Any>, min?: T0, max?: T0): 
  HKT<'Range', T0> => 
  new (thisArg.constructor/* || Range<T0>()*/)(min, max)
);

declare module 'lib/Range/impl' {
  namespace Range  {
    interface KindToHKT<T0> {
      'Range T0': Range<T0>;
      'Range': Range<T0>;
      _: '';
    }
  }
}