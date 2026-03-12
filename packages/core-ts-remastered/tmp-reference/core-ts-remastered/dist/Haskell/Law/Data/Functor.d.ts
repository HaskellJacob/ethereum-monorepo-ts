import * as TypeClass from 'lib/Haskell/TypeClass';
import * as Type from 'lib/Haskell/Type';
import * as T from 'lib/Type';
interface FunctorLaw {
    <F extends TypeClass.Data.Functor.Kind, Ts extends T.Tuple>(_: TypeClass.Data.Functor<F, Ts>): {
        identity: (<A>(args: {
            fA: TypeClass.HKT<F, [A, ...Ts]>;
            id0: (_: A) => A;
            id1: (_: TypeClass.HKT<F, [A, ...Ts]>) => TypeClass.HKT<F, [A, ...Ts]>;
        }) => (compare: (a: TypeClass.HKT<F, [A, ...Ts]>) => (b: TypeClass.HKT<F, [A, ...Ts]>) => Type.Data.Bool) => Type.Data.Bool);
        composition: (<A, B, C>(args: {
            fA: TypeClass.HKT<F, [A, ...Ts]>;
            f: (_: B) => C;
            g: (_: A) => B;
        }) => (compare: (a: TypeClass.HKT<F, [C, ...Ts]>) => (b: TypeClass.HKT<F, [C, ...Ts]>) => Type.Data.Bool) => Type.Data.Bool);
    };
}
declare let FunctorLaw: FunctorLaw;
export { FunctorLaw as Functor };
