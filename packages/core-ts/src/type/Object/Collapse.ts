import * as T from 'lib/type'

type Collapse<TObject extends T.Any> = (
  TObject extends (...args: infer TArgs) => infer TRet ? 
  ((...args: Collapse<TArgs>) => Collapse<TRet>) & { [K in keyof TObject]: TObject[K] } :
  TObject extends T.Object ? 
  { [K in keyof TObject]: TObject[K] } : 
  TObject
);

export {Collapse}