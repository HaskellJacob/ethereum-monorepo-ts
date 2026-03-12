import * as T from 'lib/Type';
/**
 * Construct a type with the properties of T except for those in type K.
 */
declare type Omit<T extends T.Object, K extends keyof T> = T.Object.Pick<T, T.Any.Exclude<keyof T, K>>;
export { Omit };
