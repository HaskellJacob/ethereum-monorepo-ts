import * as T from 'lib/type';
declare let ownKey: <O extends T.Object>(obj: O, key: T.Any) => key is keyof O;
export { ownKey };
