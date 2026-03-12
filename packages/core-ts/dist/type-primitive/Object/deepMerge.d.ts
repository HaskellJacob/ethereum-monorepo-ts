import * as T from 'lib/type';
declare let deepMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => [newTarget: T.Object.DeepCollapse<TTarget & TSource>][0];
export { deepMerge };
