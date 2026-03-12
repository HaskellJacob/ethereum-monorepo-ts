import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let $Number: TypeGuard<T.Number> & {
    _: <T extends T.Number>(value: T) => TypeGuard<T.Number<T>>;
    Range: <TMin extends T.Number, TMax extends T.Number>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Number.Range<TMin, TMax>>;
    String: TypeGuard<T.Number.String<number>> & {
        _: <T_1 extends T.Number>(value: T_1) => TypeGuard<T.Number.String<T_1>>;
        Range: <TMin_1 extends T.Number, TMax_1 extends T.Number>(minValue: TMin_1, maxValue: TMax_1) => TypeGuard<T.Number.Range<TMin_1, TMax_1>>;
    };
};
export { $Number as Number };
