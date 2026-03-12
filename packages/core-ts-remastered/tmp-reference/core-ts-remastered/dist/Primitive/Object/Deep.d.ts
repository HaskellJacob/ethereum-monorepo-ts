import * as T from 'lib/Type';
declare let shallowMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => T.Object.DeepSelfMerge<TTarget & TSource>;
declare let deepMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => [newTarget: T.Object.DeepSelfMerge<TTarget & TSource>][0];
export { shallowMerge, deepMerge, };
