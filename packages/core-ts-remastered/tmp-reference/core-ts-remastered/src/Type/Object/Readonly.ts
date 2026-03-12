import {Object} from 'lib/Type/Object'

/**
 * Make all properties in T readonly
 */
type Readonly<T extends Object> = {
  readonly [P in keyof T]: T[P];
};

export {Readonly,Object}