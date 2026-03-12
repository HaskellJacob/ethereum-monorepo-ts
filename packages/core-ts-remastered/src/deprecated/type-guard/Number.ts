import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'
import * as $T from 'lib/type-primitive'

let Number = (function () {
  let Number: TypeGuard<T.Number>;
  Number = TypeGuard(
    (target, success, error) => {
      if (typeof target === 'number') {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Number => (
      typeof target === 'number' &&
      !isNaN(target)
    ),
    () => ['Number']
  );
  let Number_: <TNumber extends T.Number>(value: TNumber) => TypeGuard<TNumber>;
  Number_ = (
    <TNumber extends T.Number>(value: TNumber) => 
    TypeGuard(
      (target, success, error) => {
        if (
          Number(target) &&
          Math.abs(target - value) < globalThis.Number.EPSILON
        ) {
          return success();
        }
        return error(target);
      },
      (target: T.Any): target is TNumber => (
        Number(target) &&
        Math.abs(target - value) < globalThis.Number.EPSILON
      ),
      () => ['Number', value]
    )
  );
  let NumberRange: <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Number>;
  NumberRange = (
    <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => 
    TypeGuard(
      (target, success, error) => {
        if (
          Number(target) &&
          !(target < minValue) &&
          !(maxValue < target)
        ) {
          return success();
        }
        return error(target);
      },
      (target: T.Any): target is T.Number => (
        Number(target) &&
        !(target < minValue) &&
        !(maxValue < target)
      ),
      () => ['Number', minValue, maxValue]
    )
  );
  let NumberString: TypeGuard<T.Number.String>;
  NumberString = TypeGuard(
    (target, success, error) => {
      if (
        typeof target === 'string' &&
        Number(target = parseFloat(target))
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Number.String => (
      typeof target === 'string' &&
      Number(target = parseFloat(target))
    ),
    () => ['Number.String']
  );
  let NumberString_: <TNumber extends T.Number>(value: TNumber) => TypeGuard<T.Number.String._<TNumber>>;
  NumberString_ = (
    <TNumber extends T.Number>(value: TNumber) => 
    TypeGuard(
      (target, success, error) => {
        if (
          typeof target === 'string' &&
          Number(target = parseFloat(target)) &&
          Math.abs(target - value) < globalThis.Number.EPSILON
        ) {
          return success();
        }
        return error(target);
      },
      (target: T.Any): target is T.Number.String._<TNumber> => (
        typeof target === 'string' &&
        Number(target = parseFloat(target)) &&
        Math.abs(target - value) < globalThis.Number.EPSILON
      ),
      () => ['Number.String', value]
    )
  );
  let NumberStringRange: <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Number>;
  NumberStringRange = (
    <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => 
    TypeGuard(
      (target, success, error) => {
        if (
          NumberString(target) &&
          NumberRange(minValue, maxValue)(target = parseFloat(target))
        ) {
          return success();
        }
        return error(target);
      },
      (target: T.Any): target is T.Number => (
        NumberString(target) &&
        NumberRange(minValue, maxValue)(target = parseFloat(target))
      ),
      () => ['Number.String', minValue, maxValue]
    )
  );

  return $T.Object.assign(
    Number,
    {
      _: Number_,
      Range: NumberRange,
      String: $T.Object.assign(NumberString, {
        _: NumberString_,
        Range: NumberStringRange,
      }),
    }
  )
})();

export {Number}
export default Number;