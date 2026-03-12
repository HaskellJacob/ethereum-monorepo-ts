import * as T from 'lib/type'
import {keys} from 'lib/type-primitive/Object/keys'
import {
  $define,
} from 'lib/common'

let shallowMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => T.Object.Collapse<TTarget & TSource>;
shallowMerge = $define(f => (target, source, shallowMerge = f()) => {
  type TTarget = typeof target;
  type TSource = typeof source;
  let merged = target as TTarget & TSource;
  keys(source).forEach(key => {
    (merged as TSource)[key] = source[key];
  });
  return merged as T.Object.Collapse<TTarget & TSource>;
});

export {shallowMerge}