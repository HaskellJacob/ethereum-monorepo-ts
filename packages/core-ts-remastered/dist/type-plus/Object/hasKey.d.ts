import * as T from '@jacob-haskell-curry/core/type';
declare let hasKey: <TObject extends T.Object>(obj: TObject, key: T.Any) => key is keyof TObject;
export { hasKey };
export default hasKey;
