import { Kind1, Kind2 } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Applicative } from 'lib/Haskell/TypeClass/Control/Applicative';
import { Bind } from 'lib/Haskell/TypeClass/Control/Bind';
interface Monad<F extends Monad.Kind, Ts extends T.Tuple> extends T.Object.Required<Monad.Minimal<F, Ts>>, Applicative<F, Ts>, Bind<F, Ts> {
    return: this['pure'];
    ['fmap_Monad']: this['fmap'];
    ['apply_Monad']: this['apply'];
}
declare namespace Monad {
    type Kind = Applicative.Kind & Bind.Kind;
    interface Minimal<F extends Monad.Kind, Ts extends T.Tuple> extends Applicative.Minimal<F, Ts>, Bind.Minimal<F, Ts> {
    }
}
declare type Monad1<F extends Kind1, T0 = never> = Monad<F, [T0]>;
declare type Monad2<F extends Kind2, T0, T1 = never> = Monad<F, [T0, T1]>;
declare let Monad: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind1ToHKT1<any> | keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Monad.Minimal<F, Ts>) => Monad<F, Ts>;
declare let Monad1: <F extends Kind1, T0 = never>(minimal: Monad.Minimal<F, [T0]>) => Monad1<F, T0>;
declare let Monad2: <F extends Kind2, T0, T1 = never>(minimal: Monad.Minimal<F, [T0, T1]>) => Monad2<F, T0, T1>;
export { Monad, Monad1, Monad2 };
