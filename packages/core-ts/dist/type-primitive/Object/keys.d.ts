import * as T from 'lib/type';
declare let keys: <A extends T.Object>(a: A) => (keyof A)[];
export { keys };
