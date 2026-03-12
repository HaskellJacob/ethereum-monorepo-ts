import { Object } from 'lib/Type/Object';
/**
 * From T, pick a set of properties whose keys are in the union K
 */
declare type Pick<T extends Object, K extends keyof T> = {
    [P in K]: T[P];
};
export { Pick };
