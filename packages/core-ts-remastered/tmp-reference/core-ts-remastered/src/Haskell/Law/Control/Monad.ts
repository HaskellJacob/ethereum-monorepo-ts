import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {compareFunctions1} from 'lib/Haskell/Law/Util'

interface MonadLaw {
  <F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple>(_: TypeClass.Control.Monad<F, Ts>): {
    /** return a >>= k = k a */
    ['left identity']: (
      <A, B>(args: {
        k: (_: A) => TypeClass.HKT<F, [B, ...Ts]>;
        a: A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /** m >>= return = m */
    ['right identity']: (
      <A>(args: {
        m: TypeClass.HKT<F, [A, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [A, ...Ts]>) => (b: TypeClass.HKT<F, [A, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /** m >>= (\x -> k x >>= h) = (m >>= k) >>= h */
    ['associativity']: (
      <A, B, C>(args: {
        m: TypeClass.HKT<F, [A, ...Ts]>;
        k: (_: A) => TypeClass.HKT<F, [B, ...Ts]>;
        h: (_: B) => TypeClass.HKT<F, [C, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [C, ...Ts]>) => (b: TypeClass.HKT<F, [C, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /** pure = return */
    ['monad and applicative 0']: (
      <A>(args: {
        a: A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [A, ...Ts]>) => (b: TypeClass.HKT<F, [A, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /** m1 <*> m2 = m1 >>= (\x1 -> m2 >>= (\x2 -> return (x1 x2))) */
    ['monad and applicative 1']: (
      <A, B>(args: {
        m1: TypeClass.HKT<F, [(_: A) => B, ...Ts]>;
        m2: TypeClass.HKT<F, [A, ...Ts]>;
        f?: (x1: (_: A) => B) => TypeClass.HKT<F, [B, ...Ts]>
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /**fmap f xs  =  xs >>= return . f */
    ['monad and applicative 2']: (
      <A, B>(args: {
        f: (_: A) => B;
        xs: TypeClass.HKT<F, [A, ...Ts]>;
        return?: (_: B) => TypeClass.HKT<F, [B, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
  };
}
let MonadLaw = U.define<MonadLaw>(MonadLaw => (
  <F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple>(Monad: TypeClass.Control.Monad<F, Ts>) => ({
    'left identity': (
      <A, B>(args: {
        k: (_: A) => TypeClass.HKT<F, [B, ...Ts]>;
        a: A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) => (
        compare
        (Monad['(>>=)'](Monad.return(args.a))(args.k))
        (args.k(args.a))
      )
    ),
    'right identity': (
      <A>(args: {
        m: TypeClass.HKT<F, [A, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [A, ...Ts]>) => (b: TypeClass.HKT<F, [A, ...Ts]>) => Type.Data.Bool) => (
        compare
        (Monad['(>>=)'](args.m)(Monad.return))
        (args.m)
      )
    ),
    'associativity': (
      <A, B, C>(args: {
        m: TypeClass.HKT<F, [A, ...Ts]>;
        k: (_: A) => TypeClass.HKT<F, [B, ...Ts]>;
        h: (_: B) => TypeClass.HKT<F, [C, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [C, ...Ts]>) => (b: TypeClass.HKT<F, [C, ...Ts]>) => Type.Data.Bool) => (
        compare
        (U.apply((x: A) => (
          Monad['(>>=)'](args.k(x))(args.h)
        ))
        (U.apply_(rhs => Monad['(>>=)'](args.m)(rhs)))
        (_ => _))
        (U.apply(Monad['(>>=)'](args.m)(args.k))
        (U.apply_(lhs => Monad['(>>=)'](lhs)(args.h)))
        (_ => _))
      )
    ),
    'monad and applicative 0': (
      <A>(args: {
        a: A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [A, ...Ts]>) => (b: TypeClass.HKT<F, [A, ...Ts]>) => Type.Data.Bool) => (
        compareFunctions1
        ((_: A) => Monad.return(_))
        ((_: A) => Monad.pure(_))
        (compare)
        (args.a)
      )
    ),
    'monad and applicative 1': (
      <A, B>(args: {
        m1: TypeClass.HKT<F, [(_: A) => B, ...Ts]>;
        m2: TypeClass.HKT<F, [A, ...Ts]>;
        f?: (x1: (_: A) => B) => TypeClass.HKT<F, [B, ...Ts]>
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) => {
        args.f = (x1: (_: A) => B) => (
          U.apply((x2: A) => (
            Monad.return(x1(x2))
          ))
          (U.apply_(rhs => Monad['(>>=)'](args.m2)(rhs)))
          (_ => _)
        );
        return (
          compare
          (Monad['<*>'](args.m1)(args.m2))
          (Monad['(>>=)'](args.m1)(args.f))
        );
      }
    ),
    'monad and applicative 2': (
      <A, B>(args: {
        f: (_: A) => B;
        xs: TypeClass.HKT<F, [A, ...Ts]>;
        return?: (_: B) => TypeClass.HKT<F, [B, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) => {
        args.return = Monad.return;
        return (
          compare
          (Monad['(<$>)'](args.f)(args.xs))
          (Monad['(>>=)'](args.xs)(U.compose(args.return, args.f)))
        );
      }
    ),
  })
));