import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import * as TP from 'lib/type-primitive'
import {Number} from 'lib/type-guard/Number'

let Int: TypeGuard<T.Int>;
Int = (
  newTypeGuard(
    (target, success, error) => {
      if (
        Number(target) &&
        Math.floor(target) == target
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Int => (
      Number(target) &&
      Math.floor(target) == target
    ),
    () => ['Int']
  )
);
let Int_: <T extends T.Int>(value: T) => TypeGuard<T.Int<T>>;
Int_ = <T extends T.Int>(value: T) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        Int(target) &&
        Math.abs(target - value) < globalThis.Number.EPSILON
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Int<T> => (
      Int(target) &&
      Math.abs(target - value) < globalThis.Number.EPSILON
    ),
    () => ['Int', value]
  )
);
let IntRange: <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Int.Range<TMin, TMax>>;
IntRange = <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        Int(target) &&
        !(target < minValue) &&
        !(maxValue < target)
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Int.Range<TMin, TMax> => (
      Int(target) &&
      !(target < minValue) &&
      !(maxValue < target)
    ),
    () => ['Int', minValue, maxValue]
  )
);
let IntString: TypeGuard<T.Int.String>;
IntString = (
  newTypeGuard(
    (target, success, error) => {
      if (
        typeof target === 'string' &&
        Int(target = parseInt(target))
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Int.String => (
      typeof target === 'string' &&
      Int(target = parseInt(target))
    ),
    () => ['Int.String']
  )
);
let IntString_: <T extends T.Int>(value: T) => TypeGuard<T.Int.String<T>>;
IntString_ = <T extends T.Int>(value: T) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        typeof target === 'string' &&
        Int(target = parseInt(target)) &&
        Math.abs(target - value) < globalThis.Number.EPSILON
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Int.String<T> => (
      typeof target === 'string' &&
      Int(target = parseInt(target)) &&
      Math.abs(target - value) < globalThis.Number.EPSILON
    ),
    () => ['Int.String', value]
  )
);
let IntStringRange: <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Int.Range<TMin, TMax>>;
IntStringRange = <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        IntString(target) &&
        IntRange(minValue, maxValue)(target = parseInt(target))
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Int.Range<TMin, TMax> => (
      IntString(target) &&
      IntRange(minValue, maxValue)(target = parseInt(target))
    ),
    () => ['Int.String', minValue, maxValue]
  )
);
let $Int = TP.Object.assign(
  Int,
  {
    _: Int_,
    Range: IntRange,
    String: TP.Object.assign(IntString, {
      _: IntString_,
      Range: IntStringRange,
    }),
  }
)

export {$Int as Int}