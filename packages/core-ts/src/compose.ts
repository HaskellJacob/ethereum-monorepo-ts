import * as T from 'lib/type'
import {$applyL} from 'lib/common'

function $compose<T0, T1, T2>(...fns: [
  (_: T1) => T2, 
  (_: T0) => T1]
): (_: T0) => T2;
function $compose<T0, T1, T2, T3>(...fns: [
  (_: T2) => T3, 
  (_: T1) => T2, 
  (_: T0) => T1]
): (_: T0) => T3;
function $compose<T0, T1, T2, T3, T4>(...fns: [
  (_: T3) => T4, 
  (_: T2) => T3, 
  (_: T1) => T2, 
  (_: T0) => T1]
): (_: T0) => T4;
function $compose(...fns: T.Fn<[T.Any]>[]): T.Fn<[T.Any]> {
  let fn: T.Fn<[T.Any]> = _ => _;
  for (let i = fns.length - 1; !(i < 0); i--) {
    fn = $applyL(fn)(fn => (
      _ => fns[i](fn(_))
    ));
  }
  return fn;
}

export {$compose}