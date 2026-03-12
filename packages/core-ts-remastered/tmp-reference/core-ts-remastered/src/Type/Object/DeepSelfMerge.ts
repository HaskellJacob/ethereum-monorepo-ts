import {Object} from 'lib/Type/Object'

type DeepSelfMerge<TObject extends Object> = (
  TObject extends (...args: infer TArgs) => infer TRet ? 
  ((...args: DeepSelfMerge<TArgs>) => DeepSelfMerge<TRet>) :
  TObject extends object ? 
  { [K in keyof TObject]: DeepSelfMerge<TObject[K]> } : 
  TObject
);

export {DeepSelfMerge}