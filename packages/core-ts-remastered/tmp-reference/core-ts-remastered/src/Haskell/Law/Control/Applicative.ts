import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {compareFunctions1} from 'lib/Haskell/Law/Util'

interface ApplicativeLaw {
  <F extends TypeClass.Control.Applicative.Kind, Ts extends T.Tuple>(_: TypeClass.Control.Applicative<F, Ts>): {
    /** pure id <*> v = v */
    identity: (
      <A>(args: {
        fA: TypeClass.HKT<F, [A, ...Ts]>;
        idA?: (_: A) => A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [A, ...Ts]>) => (b: TypeClass.HKT<F, [A, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /** pure (.) <*> u <*> v <*> w = u <*> (v <*> w) */
    composition: (
      <A, B, C>(args: {
        ['(.)']: (_: (_: B) => C) => (_: (_: A) => B) => (_: A) => C;
        u: TypeClass.HKT<F, [(_: B) => C, ...Ts]>;
        v: TypeClass.HKT<F, [(_: A) => B, ...Ts]>;
        w: TypeClass.HKT<F, [A, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [C, ...Ts]>) => (b: TypeClass.HKT<F, [C, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /** pure f <*> pure x = pure (f x) */
    homomorphism: (
      <A, B>(args: {
        f: (_: A) => B;
        x: A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
    /** u <*> pure y = pure ($ y) <*> u */
    interchange: (
      <A, B>(args: {
        u: TypeClass.HKT<F, [(_: A) => B, ...Ts]>;
        y: A;
        ['_ $ y']?: (_: (_: A) => B) => B;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) =>
      Type.Data.Bool
    );
  };
}
let ApplicativeLaw = U.define<ApplicativeLaw>(ApplicativeLaw => (
  <F extends TypeClass.Control.Applicative.Kind, Ts extends T.Tuple>(Applicative: TypeClass.Control.Applicative<F, Ts>) => ({
    identity: (
      <A>(args: {
        fA: TypeClass.HKT<F, [A, ...Ts]>;
        idA?: (_: A) => A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [A, ...Ts]>) => (b: TypeClass.HKT<F, [A, ...Ts]>) => Type.Data.Bool) => {
        args.idA = _ => _;
        return (
          compare
          (U.apply(Applicative.pure(args.idA))
          (U.apply_(lhs => Applicative.apply(lhs)(args.fA)))
          (_ => _))
          (args.fA)
        );
      }
    ),
    composition: (
      <A, B, C>(args: {
        ['(.)']: (_: (_: B) => C) => (_: (_: A) => B) => (_: A) => C;
        u: TypeClass.HKT<F, [(_: B) => C, ...Ts]>;
        v: TypeClass.HKT<F, [(_: A) => B, ...Ts]>;
        w: TypeClass.HKT<F, [A, ...Ts]>;
      }) =>
      (compare: (a: TypeClass.HKT<F, [C, ...Ts]>) => (b: TypeClass.HKT<F, [C, ...Ts]>) => Type.Data.Bool) => (
        compare
        (U.apply(Applicative.pure(args['(.)']))
        (U.apply_(lhs => Applicative['<*>'](lhs)(args.u)))
        (U.apply_(lhs => Applicative['<*>'](lhs)(args.v)))
        (U.apply_(lhs => Applicative['<*>'](lhs)(args.w)))
        (_ => _))
        (U.apply(Applicative['<*>'](args.v)(args.w))
        (U.apply_(lhs => Applicative['<*>'](args.u)(lhs)))
        (_ => _))
      )
    ),
    homomorphism: (
      <A, B>(args: {
        f: (_: A) => B;
        x: A;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) => (
        compare
        (U.apply(Applicative.pure(args.f))
        (U.apply_(lhs => Applicative['<*>'](lhs)(Applicative.pure(args.x))))
        (_ => _))
        (Applicative.pure(args.f(args.x)))
      )
    ),
    interchange: (
      <A, B>(args: {
        u: TypeClass.HKT<F, [(_: A) => B, ...Ts]>;
        y: A;
        ['_ $ y']?: (_: (_: A) => B) => B;
      }) =>
      (compare: (a: TypeClass.HKT<F, [B, ...Ts]>) => (b: TypeClass.HKT<F, [B, ...Ts]>) => Type.Data.Bool) => {
        args['_ $ y'] = (_: (_: A) => B) => (U.h('($)'))(_)(args.y);
        return (
          compare
          (Applicative['<*>'](args.u)(Applicative.pure(args.y)))
          (U.apply(args['_ $ y'])
          (U.apply_(lhs => Applicative['<*>'](Applicative.pure(lhs))(args.u)))
          (_ => _))
        )
      }
    )
  })
))