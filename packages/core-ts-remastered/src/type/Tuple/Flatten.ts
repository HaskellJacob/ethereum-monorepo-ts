import * as T from 'lib/type'

type _Flatten<
  Tss extends T.Tuple, 
  Ts extends T.Tuple = []
> = 
  {
    0: _Flatten<T.Tuple.Tail<Tss>, T.Tuple.Concat<Ts, T.Tuple.Head<Tss>>>;
    1: Ts;
  }[T.Any.Extend<T.Tuple.Size<Tss>, 0>];
type Flatten<
  Tss extends T.Tuple
> = _Flatten<Tss>;

export {Flatten}
export default Flatten;