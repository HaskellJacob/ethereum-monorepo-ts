import * as T from 'lib/type'

let keys: <A extends T.Object>(a: A) => (keyof A)[];
keys = a => Reflect.ownKeys(a as object) as (keyof typeof a)[];

export {keys}