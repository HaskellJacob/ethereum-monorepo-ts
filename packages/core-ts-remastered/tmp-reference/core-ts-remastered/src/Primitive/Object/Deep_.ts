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

let deepMerge: <TTarget extends T.Object, TSources extends T.Object[]>(target: TTarget, ...sources: TSources) => [newTarget: T.Object.DeepSelfMerge<TTarget & T.Any.IntersectUnion<TSources[number]>>][0];
deepMerge = (target, ...sources) => {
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
  sources.forEach(source => {
    deepMerge(target, source);
  });
  return U.placeholder(target);
};

export {
  shallowMerge,
  deepMerge,
}