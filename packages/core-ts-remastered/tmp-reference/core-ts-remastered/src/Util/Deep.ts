import {define, apply} from 'lib/Util/Common'
import {trampoline_, Trampoline} from 'lib/Util/Trampoline'
import {SubpropertyMerge, DeepMerge} from 'lib/Type/Common'

let shallowCopy: <TTarget, TSource>(target: TTarget, source: TSource) => SubpropertyMerge<TTarget & TSource>;
shallowCopy = define(f => (target, source, shallowCopy = f()) => {
  type TTarget = typeof target;
  type TSource = typeof source;
  let merged = target as TTarget & TSource;
  for (let key in source) {
    (merged as TSource)[key] = source[key];
  }
  return merged as SubpropertyMerge<TTarget & TSource>;
});

let deepCopy: <TTarget, TSource>(target: TTarget, source: TSource) => [newTarget: SubpropertyMerge<TTarget & TSource>][0];
deepCopy = define(f => (target, source) => {
  type TTarget = typeof target;
  type TSource = typeof source;
  let deepCopy: (target: any, source: any) => [newTarget: any][0];
  deepCopy = define(f => (target, source, deepCopy = f()) => {
    if (Array.isArray(source)) {
      return source.slice();
    }
    if (typeof source === 'object') {
      for (let key in source) {
        if (!(key in target)) {
          target[key] = {};
        }
        target[key] = deepCopy(target[key], source[key]);
      }
      return target;
    }
    return source;
  });
  deepCopy = (target, source) => {
    let deepCopy: (target: any, source: any, cont?: Trampoline.Cont<typeof target>) => [newTarget: any][0];
    deepCopy = trampoline_((deepCopy, target, source, cont = target => target) => {
      if (Array.isArray(source)) {
        return cont(source.slice());
      }
      if (typeof source === 'object') {
        let makeCont: (cont: Trampoline.Cont<typeof target>) => typeof cont;
        makeCont = cont => cont;
        for (let key in source) {
          if (!(key in target)) {
            target[key] = {};
          }
          makeCont = apply(makeCont)(makeCont => cont => makeCont(target => (
            deepCopy(target[key], source[key], value => {
              target[key] = value;
              return cont(target);
            })
          )));
        }
        return makeCont(cont)(target);
      }
      return cont(source);
    });
    return deepCopy(target, source);
  };
  return deepCopy(target, source) as SubpropertyMerge<TTarget & TSource>;
});

export {
  shallowCopy,
  deepCopy,
  SubpropertyMerge,
  DeepMerge,
}