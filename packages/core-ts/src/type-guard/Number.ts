import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import * as TP from 'lib/type-primitive'

let Number: TypeGuard<T.Number>;
Number = (
  newTypeGuard(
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
  )
);
let Number_: <T extends T.Number>(value: T) => TypeGuard<T.Number<T>>;
Number_ = <T extends T.Number>(value: T) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        Number(target) &&
        Math.abs(target - value) < globalThis.Number.EPSILON
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Number<T> => (
      Number(target) &&
      Math.abs(target - value) < globalThis.Number.EPSILON
    ),
    () => ['Number', value]
  )
);
let NumberRange: <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Number.Range<TMin, TMax>>;
NumberRange = <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => (
  newTypeGuard(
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
    (target: T.Any): target is T.Number.Range<TMin, TMax> => (
      Number(target) &&
      !(target < minValue) &&
      !(maxValue < target)
    ),
    () => ['Number', minValue, maxValue]
  )
);
let NumberString: TypeGuard<T.Number.String>;
NumberString = (
  newTypeGuard(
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
  )
);
let NumberString_: <T extends T.Number>(value: T) => TypeGuard<T.Number.String<T>>;
NumberString_ = <T extends T.Number>(value: T) => (
  newTypeGuard(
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
    (target: T.Any): target is T.Number.String<T> => (
      typeof target === 'string' &&
      Number(target = parseFloat(target)) &&
      Math.abs(target - value) < globalThis.Number.EPSILON
    ),
    () => ['Number.String', value]
  )
);
let NumberStringRange: <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Number.Range<TMin, TMax>>;
NumberStringRange = <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        NumberString(target) &&
        NumberRange(minValue, maxValue)(target = parseFloat(target))
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Number.Range<TMin, TMax> => (
      NumberString(target) &&
      NumberRange(minValue, maxValue)(target = parseFloat(target))
    ),
    () => ['Number.String', minValue, maxValue]
  )
);
let $Number = TP.Object.assign(
  Number,
  {
    _: Number_,
    Range: NumberRange,
    String: TP.Object.assign(NumberString, {
      _: NumberString_,
      Range: NumberStringRange,
    }),
  }
)

export {$Number as Number}