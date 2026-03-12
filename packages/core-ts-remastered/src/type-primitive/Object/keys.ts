import * as T from 'lib/type'

let keys: <TObject extends T.Object>(obj: TObject) => (keyof TObject)[];
keys = obj => Reflect.ownKeys(obj) as (keyof typeof obj)[];

export {keys}
export default keys;