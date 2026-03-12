import * as T from 'lib/type';
type Args<TFunction> = TFunction extends T.Function<infer TArgs> ? TArgs : never;
export { Args };
export default Args;
