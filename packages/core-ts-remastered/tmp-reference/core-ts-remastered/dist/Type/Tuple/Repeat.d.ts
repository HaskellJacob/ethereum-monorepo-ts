import * as T from 'lib/Type';
declare type Repeat<N extends T.Int, T = T.Any> = _Repeat<N, T>;
declare type _Repeat<N extends T.Int, T = T.Any, TTuple extends T.Tuple<T[]> = []> = ({
    0: _Repeat<N, T, [...TTuple, T]>;
    1: TTuple;
}[T.Any.Extend<T.Tuple.Size<TTuple>, N>]);
export { Repeat };
