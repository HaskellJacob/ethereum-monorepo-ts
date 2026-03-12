import { Object } from 'lib/Type/Object';
/**
 * Make all properties in T optional
 */
declare type Partial<T extends Object> = {
    [P in keyof T]?: T[P];
};
export { Partial };
