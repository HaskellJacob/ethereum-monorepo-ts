import * as $ from 'lib/$0'
import * as T from 'lib/type'
import * as TG from 'lib/type-guard'

declare namespace Range {}
interface Range<T> {
  constructor: typeof Range;
}
class Range<T> {
  min?: T;
  max?: T;
  constructor(min?: T, max?: T) {
    this.min = TG.Undefined().guard(min) ? min : this.middleware(min);
    this.max = TG.Undefined().guard(max) ? max : this.middleware(max);
  }
  protected middleware(value: T):
  T {
    return value;
  }
  contain(value: T):
  T.Bool {
    let minValue = this.min;
    let maxValue = this.max;
    return 0 ||
    (TG.Undefined().guard(minValue) || (this.lt(minValue, value))) &&
    (TG.Undefined().guard(maxValue) || (this.gt(maxValue, value)));
  }
  offset(value: T):
  Range<T> {
    let {min, max} = this;
    return new Range(TG.Undefined().guard(min) ? min : this.add(min, value), TG.Undefined().guard(max) ? max : this.add(max, value));
  }
  toString():
  T.String {
    return `["${this.min}", "${this.max}"]`;
  }
  protected lt(value0: T, value1: T):
  T.Bool {
    return this.constructor.lt(value0, value1);
  }
  protected gt(value0: T, value1: T):
  T.Bool {
    return this.constructor.gt(value0, value1);
  }
  protected add(value0: T, value1: T):
  T {
    return this.constructor.add(value0, value1);
  }
  static lt<T>(value0: T, value1: T):
  T.Bool {
    throw new $.Error.AbstractMethod;
  }
  static gt<T>(value0: T, value1: T):
  T.Bool {
    return this.lt(value1, value0);
  }
  static add<T>(value0: T, value1: T):
  T {
    throw new $.Error.AbstractMethod;
  }
  static hof = {
    offset: $.create<<T>(value: T) => <TRange extends $.ClassES6<Range<T>>>(Range: TRange) => TRange>(
      valueOffset => Range0 => {
        class Range1 extends Range0 {}
        $.applyL(Range1.prototype.middleware)
        (middleware => {
          Range1.prototype.middleware = function (this: Range1, value) {
            return this.add(new $.Function(middleware).apply(this, [value]), valueOffset);
          };
        });
        return Range1;
      }
    ),
  };
}

export {Range}
export default Range