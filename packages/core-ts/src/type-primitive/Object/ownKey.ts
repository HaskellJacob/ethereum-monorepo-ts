import * as T from 'lib/type'

let ownKey: <O extends T.Object>(obj: O, key: T.Any) => key is keyof O;
ownKey = (obj, key): key is keyof typeof obj => (
  key in obj
);

export {ownKey}