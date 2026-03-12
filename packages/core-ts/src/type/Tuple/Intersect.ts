import * as T from 'lib/type'

type Intersect<TTuple extends T.Tuple, TIntersection = {}> = (
  {
    0: (
      TTuple extends [infer THead, ...infer TTail] ?
      Intersect<TTail, TIntersection & THead> :
      never
    );
    1: TIntersection;
  }[T.Any.Extend<T.Tuple.Size<TTuple>, 0>]
);
type $Intersect<TTuple extends T.Tuple> = Intersect<TTuple>;

export {$Intersect as Intersect}