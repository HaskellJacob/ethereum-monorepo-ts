import * as T from 'lib/Type';
declare type Indices<TTuple extends T.Tuple> = T.Any.Exclude<T.Object.Partial<TTuple>['length'], TTuple['length']> & number;
declare type StringIndices<TTuple extends T.Tuple> = T.Any.Exclude<keyof TTuple, keyof T.Tuple>;
export { Indices, StringIndices };
