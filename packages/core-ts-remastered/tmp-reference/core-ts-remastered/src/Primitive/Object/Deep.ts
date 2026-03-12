import * as U from 'lib/Util'
import * as T from 'lib/Type'
import {keys} from 'lib/Primitive/Object/Common'

let shallowMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => T.Object.DeepSelfMerge<TTarget & TSource>;
shallowMerge = U.define(f => (target, source, shallowMerge = f()) => {
  type TTarget = typeof target;
  type TSource = typeof source;
  let merged = target as TTarget & TSource;
  keys(source).forEach(key => {
    (merged as TSource)[key] = source[key];
  });
  return merged as T.Object.DeepSelfMerge<TTarget & TSource>;
});

let deepMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => [newTarget: T.Object.DeepSelfMerge<TTarget & TSource>][0];
deepMerge = (target, source) => {
  let deepMerge: (target: any, source: any) => [newTarget: any][0];
  deepMerge = U.define(f => (target, source, deepMerge = f()) => {
    if (Array.isArray(source)) {
      return source.slice();
    }
    if (typeof source === 'object') {
      keys(source).forEach(key => {
        if (!(key in target)) {
          target[key] = {};
        }
        target[key] = deepMerge(target[key], source[key]);
      });
      return target;
    }
    return source;
  });
  return U.placeholder(deepMerge(target, source))
};

export {
  shallowMerge,
  deepMerge,
}