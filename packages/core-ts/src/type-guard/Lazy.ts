import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {Array} from 'lib/primitive'
import * as TP from 'lib/type-primitive'
import {Undefined} from 'lib/type-guard/Undefined'

let Lazy: <T0>(tag: T.String, guards: {[K in keyof T0]: () => TypeGuard<T0[K]>}, maxDepth?: T.Int) => TypeGuard<T0>;
Lazy = (
  <T0>(tag: T.String, guards: {[K in keyof T0]: () => TypeGuard<T0[K]>}, maxDepth: T.Int = 10) =>
  (function () {
    let Lazy = newTypeGuard(
      (target, success, error) => {
        let result: TypeGuard.ValidationResult;
        let keys = TP.Object.keys(guards);
        let j = 0, n = keys.length;
        for (let i = 0; i ^ n; i++) {
          let guard = guards[keys[i]];
          if ((result = guard().validate(target)).type === 'error') {
            j++;
            break;
          }
        }
        if (j != 0) 
          return error(target);
        else
          return success();
      },
      (target: T.Any): target is T0 => (
        new Array(TP.Object.keys(guards)).every(key => (
          guards[key]()(target)
        ))
      ),
      (depth) => [
        'Lazy', tag, 
        depth < maxDepth ?
        TP.Object.map(guards as T.Object.Record<keyof T.Any, () => TypeGuard>)(guardThunk => {
          return guardThunk().tag(depth + 1);
        }) :
        {}
      ]
    );
    return Lazy;
  })()
);

export {Lazy}