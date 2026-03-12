import * as T from 'lib/type';
declare let shallowMerge: <TTarget extends T.Object, TSource extends T.Object>(target: TTarget, source: TSource) => T.Object.Collapse<TTarget & TSource>;
export { shallowMerge };
