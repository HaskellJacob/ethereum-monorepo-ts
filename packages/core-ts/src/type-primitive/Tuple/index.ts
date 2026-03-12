import * as T from 'lib/type'

let Tuple: <T extends any[]>(...args: T) => T.Tuple<T>;
Tuple = (...args) => args;

export {Tuple}