import * as T from 'lib/type'
/*
type Cast<
  T0, 
  T1
> = (
  {
    0: T1;
    1: T0;
  }[T.Any.Extend<T0, T1>]
);
*/
type Cast<
  T0, 
  T1
> = T0 extends T1 ? T0 : T1;

export {Cast}
export default Cast;