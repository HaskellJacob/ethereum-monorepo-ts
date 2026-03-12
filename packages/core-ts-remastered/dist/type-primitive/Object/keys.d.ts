import * as T from 'lib/type';
declare let keys: <TObject extends T.Object>(obj: TObject) => (keyof TObject)[];
export { keys };
export default keys;
