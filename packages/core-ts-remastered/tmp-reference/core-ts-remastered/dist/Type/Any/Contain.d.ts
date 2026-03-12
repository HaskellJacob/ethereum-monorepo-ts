import * as T from 'lib/Type';
declare type Contain<T extends T.Any, U extends T.Any> = ([
    U
] extends [never] ? 0 : [
    T
] extends [never] ? 1 : U extends T.Any ? (1 extends (T extends T.Any ? T.Any.Extend<T, U> : 0) ? 1 : 0) : 0);
export { Contain };
