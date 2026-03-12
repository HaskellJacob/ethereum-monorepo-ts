import * as T from '@jacob-haskell-curry/core/type';
declare namespace Middleware {
    interface Function<T0, T1> {
        (store: T0, resolve: (store: T1) => void, reject: (reasons: T.Any[]) => void): void;
    }
}
interface Middleware<T0 = T.Any, T1 = T0> {
}
declare class Middleware<T0, T1> {
    fn: Middleware.Function<T0, T1>;
    constructor(fn: Middleware.Function<T0, T1>);
    static Any: {
        <T0_1, T1_1>(__0: Middleware<T0_1, T1_1>): Middleware<T0_1, T1_1>;
        <T0_2, T1_2, T2>(__0: Middleware<T0_2, T1_2>, __1: Middleware<T0_2, T2>): Middleware<T0_2, T1_2 | T2>;
        <T0_3, T1_3, T2_1, T3>(__0: Middleware<T0_3, T1_3>, __1: Middleware<T0_3, T2_1>, __2: Middleware<T0_3, T3>): Middleware<T0_3, T1_3 | T2_1 | T3>;
        (...middlewares: Middleware<any, any>[]): Middleware<any, any>;
    };
    static All: {
        <T0_1, T1_1>(__0: Middleware<T0_1, T1_1>): Middleware<T0_1, T1_1>;
        <T0_2, T1_2, T2>(__0: Middleware<T0_2, T1_2>, __1: Middleware<T1_2, T2>): Middleware<T0_2, T2>;
        <T0_3, T1_3, T2_1, T3>(__0: Middleware<T0_3, T1_3>, __1: Middleware<T1_3, T2_1>, __2: Middleware<T2_1, T3>): Middleware<T0_3, T3>;
        (...middlewares: Middleware<any, any>[]): Middleware<any, any>;
    };
}
export { Middleware };
