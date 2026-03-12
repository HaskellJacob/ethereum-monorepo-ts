import {Object} from 'lib/Type/Object'

/**
 * Make all properties in T optional
 */
type Partial<T extends Object> = { [P in keyof T]?: T[P]; }

export {Partial}