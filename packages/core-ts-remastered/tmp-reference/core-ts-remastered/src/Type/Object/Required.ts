import {Object} from 'lib/Type/Object'

type Required<T extends Object> = { [P in keyof T]-?: T[P]; }

export {Required}