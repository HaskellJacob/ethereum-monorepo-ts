import * as T from 'lib/type'
import {TypeGuard, isTypeGuard} from 'lib/type-guard/type'
import * as TP from 'lib/type-primitive'
import {Object} from 'lib/type-guard/Object'
import {
  $create,
  $define,
  $placeholder,
} from 'lib/common'

const GuardErrorSymbol = Symbol('GuardError');
type GuardErrorSymbol = typeof GuardErrorSymbol;
interface GuardError {
  [GuardErrorSymbol]: true;
  tag: TypeGuard['tag'];
  path: T.String[];
  value: T.Any;
}
let isGuardError = (value: T.Any): value is GuardError => (
  value !== undefined &&
  value !== null &&
  !!value[GuardErrorSymbol]
);
let newGuardError: (value: Omit<GuardError, GuardErrorSymbol>) => GuardError;
newGuardError = value => (
  TP.Object.assign(value, {
    [GuardErrorSymbol]: TP.Bool(true),
  })
);

let guard: (
  <TTypeGuard extends TypeGuard>(guard: TTypeGuard) => 
  (value: T.Any) =>
  TypeGuard.TValue<TTypeGuard>
) = guard => value => {
  let recGuard: (guard: TypeGuard, value: unknown) => void;
  recGuard = $define(f => (guard, value, recGuard = f()) => {
    if (isTypeGuard(guard)) {
      if (
        isObjectTypeGuard(guard) &&
        Object({})(value)
      ) {
        let objGuard = guard;
        for (let key in guard) {
          try {
            let thisGuard = objGuard[key] as TypeGuard;
            if (key in value) {
              let subValue = value[key];
              if (thisGuard(subValue)) {

              } else {
                recGuard(thisGuard, subValue);
              }
            } else {
              throw newGuardError({
                tag: thisGuard.tag,
                path: [],
                value: undefined,
              });
            }
          } catch (guardError) {
            if (isGuardError(guardError)) {
              guardError.path.push(key);
            }
            throw guardError;
          }
        }
      } else if (!guard(value)) {
        throw newGuardError({
          tag: guard.tag,
          path: [],
          value,
        });
      }
      return;
    }
    throw new Error(`!isTypeGuard(guard)`);
  });
  recGuard(guard, value);
  return value;
};
guard = guard => value => {
  value = guard.parse(value);
  let result = guard.validate(value);
  if (result.type === 'error') {
    result.stackTrace.path.reverse();
    throw result.stackTrace;
  }
  return value;
}
let isObjectTypeGuard: (guard: TypeGuard) => T.Bool;
isObjectTypeGuard = guard => guard.tag[0] === 'Object';

export {guard}