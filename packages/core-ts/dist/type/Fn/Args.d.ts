import * as T from 'lib/type';
type Args<TFn> = TFn extends ((...args: infer TArgs) => T.Any) ? TArgs : never;
export { Args };
