import * as T from 'lib/type';
/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Pick<T extends T.Object, K extends keyof T> = {
    [P in K]: T[P];
};
export { Pick };
