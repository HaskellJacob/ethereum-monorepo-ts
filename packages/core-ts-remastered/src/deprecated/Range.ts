import * as $ from 'lib/$0'
import * as T from 'lib/type'

interface RangeInternalKeys {
  readonly minValue: unique symbol;
  readonly maxValue: unique symbol;
}
const RangeInternalKeys = {
  minValue: Symbol(),
  maxValue: Symbol(),
} as RangeInternalKeys;
let _ = RangeInternalKeys;
type _ = typeof _;

interface Range<T0> {
  [_.minValue]: T0 | null;
  [_.maxValue]: T0 | null;
  min: () => T0 | null;
  max: () => T0 | null;
  setMin: (value: T0 | null) => [thisArg: Range<T0>][0];
  setMax: (value: T0 | null) => [thisArg: Range<T0>][0];
  contain: (value: T0) => T.Bool;
  lt: (minValue: T0, value: T0) => T.Bool;
  gt: (maxValue: T0, value: T0) => T.Bool;
  toString: () => T.String;
}
declare namespace Range {
  interface Constructor {
    new <T0>(minValue: T0 | null, maxValue: T0 | null): Range<T0>;
    static: {
      lt: <T0>(minValue: T0, value: T0) => T.Bool;
      offset: <T0>(value: T0, offset: T0) => [newValue: T0][0];
    };
    clone: () => Constructor;
    offset: (offset: T.Any) => (Range: Constructor) => Constructor;
  }
}

let Range = (function RangeThunk(): Range.Constructor {
  return 0 ||
  class Range<T0> {
    [_.minValue]: T0 | null;
    [_.maxValue]: T0 | null;
    constructor(minValue: T0 | null, maxValue: T0 | null) {
      this[_.minValue] = minValue;
      this[_.maxValue] = maxValue;
    }
    min = (
      ():
      T0 | null =>
      this[_.minValue]
    );
    max = (
      ():
      T0 | null =>
      this[_.maxValue]
    );
    setMin = (
      (value: T0 | null):
      Range<T0> =>
      (this[_.minValue] = value, this)
    );
    setMax = (
      (value: T0 | null):
      Range<T0> =>
      (this[_.maxValue] = value, this)
    );
    contain = (
      (value: T0):
      T.Bool => {
        let minValue = this.min();
        let maxValue = this.max();
        return 0 ||
        (!minValue || (this.lt(minValue, value))) &&
        (!maxValue || (this.gt(maxValue, value)));
      }
    );
    lt = (
      (minValue: T0, value: T0):
      T.Bool =>
      Range.static.lt(minValue, value)
    );
    gt = (
      (maxValue: T0, value: T0):
      T.Bool =>
      !(this.lt(maxValue, value))
    );
    toString = (
      ():
      T.String =>
      `["${this.min()}", "${this.max()}"]`
    );
    static static = {
      lt: (
        (minValue, value) =>
        minValue < value
      ),
      offset: (
        <T0>(value: T0, offset: T0) =>
        (typeof value === 'number' && typeof offset === 'number') ?
        (value + offset) as T0 & T.Int as T0 :
        (value)
      )
    };
    static clone = (
      ():
      typeof Range => {
        let NewRange = RangeThunk();
        NewRange.static.lt = $.Function.clone(Range.static.lt);
        return 0 ||
        NewRange;
      }
    );
    static offset = (
      offset =>
      Range => {
        Range.static.lt = $.applyL(Range.static.lt)(lt => (minValue, value) => (
          lt(Range.static.offset(minValue, offset), value)
        ));
        return 0 ||
        Range;
      }
    );
  };
})();

export {Range}
export default Range;