import * as T from 'lib/Type';
/**
 * Construct a type with a set of properties K of type T
 */
declare type Record<K extends keyof T.Any, T = T.Any> = {
    [P in K]: T;
};
export { Record };
