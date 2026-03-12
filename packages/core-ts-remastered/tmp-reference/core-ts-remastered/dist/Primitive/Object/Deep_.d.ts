import * as T from 'lib/Type';
declare let shallowMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => T.Object.DeepSelfMerge<TTarget & TSource>;
declare let deepMerge: <TTarget extends T.Object, TSources extends T.Object[]>(target: TTarget, ...sources: TSources) => [newTarget: T.Object.DeepSelfMerge<TTarget & T.Any.IntersectUnion<TSources[number]>>][0];
export { shallowMerge, deepMerge, };
