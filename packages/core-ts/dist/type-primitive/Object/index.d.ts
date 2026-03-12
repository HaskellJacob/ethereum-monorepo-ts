import * as T from 'lib/type';
import * as fn from 'lib/type-primitive/Object/function';
declare let $Object: (<T extends {}>(value: T) => T.Object<T>) & {
    assign: typeof fn.assign;
    deepMerge: <TTarget extends {}, TSource extends {}>(target: TTarget, source: TSource) => T.Object.DeepCollapse<TTarget & TSource>;
    keys: <A extends {}>(a: A) => (keyof A)[];
    map: <K extends string | number | symbol, V>(obj: T.Object.Record<K, V>) => <U>(f: (value: V, key: K) => U) => T.Object.Record<K, U>;
    ownKey: <O extends {}>(obj: O, key: any) => key is keyof O;
    shallowMerge: <TTarget_1 extends {}, TSource_1 extends {}>(target: TTarget_1, source: TSource_1) => T.Object.Collapse<TTarget_1 & TSource_1>;
};
export { $Object as Object };
