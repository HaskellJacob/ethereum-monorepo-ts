import * as T from 'lib/Type'

type Extend<
  T0, 
  T1
> = (
  [T0] extends [never] ?
  0 :
  T0 extends T1 ? 1 : 0  
);

export {Extend}
export default Extend