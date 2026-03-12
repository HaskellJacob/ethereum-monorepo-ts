import * as T from 'lib/type'

type DeepCollapse<TObject extends T.Any> = (
  TObject extends (...args: infer TArgs) => infer TRet ? 
  ((...args: DeepCollapse<TArgs>) => DeepCollapse<TRet>) & DeepCollapse<{ [K in keyof TObject]: TObject[K] }> :
  TObject extends T.Object ? 
  { [K in keyof TObject]: DeepCollapse<TObject[K]> } : 
  TObject
);

export {DeepCollapse}