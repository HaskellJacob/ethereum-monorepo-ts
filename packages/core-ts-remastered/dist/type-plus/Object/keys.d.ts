import * as T from '@jacob-haskell-curry/core/type';
declare let keys: <TObject extends T.Object>(obj: TObject) => (keyof TObject)[];
export { keys };
export default keys;
