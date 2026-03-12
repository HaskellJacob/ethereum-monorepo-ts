import { SubpropertyMerge, DeepMerge } from 'lib/Type/Common';
declare let shallowCopy: <TTarget, TSource>(target: TTarget, source: TSource) => SubpropertyMerge<TTarget & TSource>;
declare let deepCopy: <TTarget, TSource>(target: TTarget, source: TSource) => [newTarget: SubpropertyMerge<TTarget & TSource>][0];
export { shallowCopy, deepCopy, SubpropertyMerge, DeepMerge, };
