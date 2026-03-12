import { Middleware } from '@jacob-haskell-curry/core/Middleware/proto/Middleware';
declare let Any: ((_: typeof Middleware) => {
    <T0, T1>(..._: [Middleware<T0, T1>]): Middleware<T0, T1>;
    <T0, T1, T2>(..._: [Middleware<T0, T1>, Middleware<T0, T2>]): Middleware<T0, T1 | T2>;
    <T0, T1, T2, T3>(..._: [Middleware<T0, T1>, Middleware<T0, T2>, Middleware<T0, T3>]): Middleware<T0, T1 | T2 | T3>;
    (...middlewares: Middleware[]): Middleware;
});
export { Any };
