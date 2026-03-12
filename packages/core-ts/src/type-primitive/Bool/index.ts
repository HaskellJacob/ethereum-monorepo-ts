import * as T from 'lib/type'

let Bool: <T extends boolean>(value: T) => T.Bool<T>;
Bool = _ => _;

export {Bool}