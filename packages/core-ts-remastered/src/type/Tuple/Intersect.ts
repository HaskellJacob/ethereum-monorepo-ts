import * as T from 'lib/type'

type _Intersect<
  TTuple extends T.Tuple, 
  TIntersection = {}
> =
  {
    0: (
      TTuple extends [infer THead, ...infer TTail] ?
      _Intersect<TTail, TIntersection & THead> :
      never
    );
    1: TIntersection;
  }[T.Any.Extend<T.Tuple.Size<TTuple>, 0>];
type Intersect<
  TTuple extends T.Tuple
> = _Intersect<TTuple>;

export {Intersect}