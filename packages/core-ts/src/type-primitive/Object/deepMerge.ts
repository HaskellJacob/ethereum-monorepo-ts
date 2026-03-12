import * as T from 'lib/type'
import {keys} from 'lib/type-primitive/Object/keys'
import {
  $placeholder,
  $define,
} from 'lib/common'

let deepMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => [newTarget: T.Object.DeepCollapse<TTarget & TSource>][0];
deepMerge = (target, source) => {
  let deepMerge: (target: any, source: any) => [newTarget: any][0];
  deepMerge = $define(f => (target, source, deepMerge = f()) => {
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
  return $placeholder(deepMerge(target, source))
};

export {deepMerge}