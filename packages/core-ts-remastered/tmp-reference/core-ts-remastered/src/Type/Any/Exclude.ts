import {Any} from 'lib/Type/Any'

/**
 * Exclude from T those types that are assignable to U
 */
type Exclude<T, U> = T extends U ? never : T;

export {Exclude}