import * as T from 'lib/Type';
declare type Extend<T0 extends T.Any, T1 extends T.Any> = ([
    T0
] extends [never] ? 0 : T0 extends T1 ? 1 : 0);
export { Extend };
