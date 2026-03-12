import * as T from 'lib/type'

/**
 * From TObject, pick a set of properties whose keys are in the union TKey
 */
type Pick<
  TObject extends T.Object, 
  TKey extends keyof TObject
> = {
  [P in TKey]: TObject[P];
};

export {Pick}
export default Pick;