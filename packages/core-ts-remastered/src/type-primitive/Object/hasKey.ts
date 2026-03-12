import * as T from 'lib/type'

let hasKey: <TObject extends T.Object>(obj: TObject, key: T.Any) => key is keyof TObject;
hasKey = (obj, key): key is keyof typeof obj => (
  key in obj
);

export {hasKey}
export default hasKey;