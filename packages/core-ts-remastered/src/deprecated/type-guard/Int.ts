import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'
import * as TP from 'lib/type-primitive'
import {Number} from 'lib/deprecated/type-guard/Number'

let Int = (function () {
  let Int: TypeGuard<T.Int>;
  Int = TypeGuard(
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
  );
  let Int_: <TInt extends T.Int>(value: TInt) => TypeGuard<TInt>;
  Int_ = (
    <TInt extends T.Int>(value: TInt) => 
    TypeGuard(
      (target, success, error) => {
        if (
          Int(target) &&
          Math.abs(target - value) < globalThis.Number.EPSILON
        ) {
          return success();
        }
        return error(target);
      },
      (target: T.Any): target is TInt => (
        Int(target) &&
        Math.abs(target - value) < globalThis.Number.EPSILON
      ),
      () => ['Int', value]
    )
  );
  let IntRange: <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Int>;
  IntRange = (
    <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => 
    TypeGuard(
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
      (target: T.Any): target is T.Int => (
        Int(target) &&
        !(target < minValue) &&
        !(maxValue < target)
      ),
      () => ['Int', minValue, maxValue]
    )
  );
  let IntString: TypeGuard<T.Int.String>;
  IntString = TypeGuard(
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
  );
  let IntString_: <TInt extends T.Int>(value: TInt) => TypeGuard<T.Int.String._<TInt>>;
  IntString_ = (
    <TInt extends T.Int>(value: TInt) => 
    TypeGuard(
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
      (target: T.Any): target is T.Int.String._<TInt> => (
        typeof target === 'string' &&
        Int(target = parseInt(target)) &&
        Math.abs(target - value) < globalThis.Number.EPSILON
      ),
      () => ['Int.String', value]
    )
  );
  let IntStringRange: <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Int>;
  IntStringRange = (
    <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => 
    TypeGuard(
      (target, success, error) => {
        if (
          IntString(target) &&
          IntRange(minValue, maxValue)(target = parseInt(target))
        ) {
          return success();
        }
        return error(target);
      },
      (target: T.Any): target is T.Int => (
        IntString(target) &&
        IntRange(minValue, maxValue)(target = parseInt(target))
      ),
      () => ['Int.String', minValue, maxValue]
    )
  );
  return TP.Object.assign(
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
})();

export {Int}
export default Int;