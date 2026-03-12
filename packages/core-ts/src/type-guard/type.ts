import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {$create, $placeholder} from 'lib/common'

const TypeGuardSymbol = Symbol('TypeGuard');
let newTypeGuard: (
  <T0>(
    validate: (target: T.Any, success: () => TypeGuard.ValidationResult.Success, error: (value?: T.Any) => TypeGuard.ValidationResult.Error) => [result: TypeGuard.ValidationResult][0],
    guard: (target: T.Any) => target is T0,
    tag: (depth: T.Int) => T.Any[],
    parse?: (target: T.Any) => T0
  ) => 
  TypeGuard<T0>
);
newTypeGuard = (
  <T0>(
    validate: (target: T.Any, success: () => TypeGuard.ValidationResult.Success, error: (value?: T.Any) => TypeGuard.ValidationResult.Error) => [result: TypeGuard.ValidationResult][0],
    guard: (target: T.Any) => target is T0,
    tag: (depth: T.Int) => T.Any[],
    parse: (target: T.Any) => T0 = target => target
  ): TypeGuard<T0> => TP.Object.assign(
    guard,
    $create<{[K in keyof TypeGuard<T0>]: TypeGuard<T0>[K]}>({
      [TypeGuardSymbol]: TP.Bool(true),
      tag,
      validate: $create<(target: T.Any) => [result: TypeGuard.ValidationResult][0]>(
        target => validate(
          target, 
          () => ({type: 'success'}),
          (value) => ({
            type: 'error', 
            stackTrace: {
              tag: tag(0),
              value,
              path: [],
            }
          })
        )
      ),
      toString: () => {
        return JSON.stringify(tag(0), null, 2);
      },
      parse,
    })
  )
);
let isTypeGuard: (value: T.Any) => value is TypeGuard;
isTypeGuard = (value: T.Any): value is TypeGuard => (
  value !== undefined &&
  value !== null &&
  !!value[TypeGuardSymbol]
);

interface TypeGuard<T0 = unknown> {
  (target: T.Any): target is T0;
  [TypeGuardSymbol]: true;
  tag: (depth: T.Int) => T.Any[];
  validate: (target: T.Any) => [result: TypeGuard.ValidationResult][0];
  toString: () => T.String;
  parse: (target: T.Any) => T0;
}
declare namespace TypeGuard {
  type TValue<TTypeGuard> = TTypeGuard extends TypeGuard<infer T0> ? T0 : never;
  namespace ValidationResult {
    interface Success<T0 = T.Any> {
      type: 'success';
      value?: T0;
    }
    interface Error<T1 = T.Any> {
      type: 'error';
      value?: T1;
      stackTrace: {
        tag: T.Any[];
        value: T.Any;
        path: (keyof T.Any)[];
      };
    }
  }
  type ValidationResult<T0 = T.Any, T1 = T.Any> = ValidationResult.Success<T0> | ValidationResult.Error<T1>;
}

export {TypeGuard, TypeGuardSymbol, newTypeGuard, isTypeGuard}