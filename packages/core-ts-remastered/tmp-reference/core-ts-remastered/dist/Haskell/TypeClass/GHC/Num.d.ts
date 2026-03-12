import { Kind0, Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Ring } from 'lib/Haskell/TypeClass/Data/Ring';
interface Num<F extends Num.Kind, Ts extends T.Tuple = []> extends T.Object.Required<Num.Minimal<F, Ts>>, Ring<F, Ts> {
}
declare namespace Num {
    type Kind = Ring.Kind;
    /** abs & signum */
    interface Minimal<F extends Num.Kind, Ts extends T.Tuple = []> extends Ring.Minimal<F, Ts> {
        abs: (_: HKT<F, Ts>) => HKT<F, Ts>;
        signum: (_: HKT<F, Ts>) => HKT<F, Ts>;
    }
}
declare type Num0<F extends Kind0> = Num<F>;
declare type Num1<F extends Kind1, T0> = Num<F, [T0]>;
declare type Num2<F extends Kind2, T0, T1> = Num<F, [T0, T1]>;
declare let Num: <F extends Num.Kind, Ts extends T.Tuple>(minimal: Num.Minimal<F, Ts>) => Num<F, Ts>;
declare let Num0: <F extends Kind0>(minimal: Num.Minimal<F>) => Num0<F>;
declare let Num1: <F extends Kind1, T0>(minimal: Num.Minimal<F, [T0]>) => Num1<F, T0>;
declare let Num2: <F extends Kind2, T0, T1>(minimal: Num.Minimal<F, [T0, T1]>) => Num2<F, T0, T1>;
export { Num, Num0, Num1, Num2 };
