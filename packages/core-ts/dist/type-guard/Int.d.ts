import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let $Int: TypeGuard<T.Int> & {
    _: <T extends T.Int>(value: T) => TypeGuard<T.Int<T>>;
    Range: <TMin extends T.Int, TMax extends T.Int>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Int.Range<TMin, TMax>>;
    String: TypeGuard<T.Int.String<number>> & {
        _: <T_1 extends T.Int>(value: T_1) => TypeGuard<T.Int.String<T_1>>;
        Range: <TMin_1 extends T.Int, TMax_1 extends T.Int>(minValue: TMin_1, maxValue: TMax_1) => TypeGuard<T.Int.Range<TMin_1, TMax_1>>;
    };
};
export { $Int as Int };
