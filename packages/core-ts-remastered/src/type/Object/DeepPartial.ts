import * as T from 'lib/type'

type DeepPartial<T0> = (
  T0 extends object ?
  {[K in keyof T0]?: DeepPartial<T0[K]>} :
  T0
);

export {DeepPartial}
export default DeepPartial