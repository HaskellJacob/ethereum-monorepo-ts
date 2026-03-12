import * as T from 'lib/type';
/**
 * Construct a type with a set of properties K of type T
 */
type Record<K extends keyof T.Any = keyof T.Any, T = T.Any> = {
    [P in K]: T;
};
export { Record };
