import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Number: TypeGuard<number> & {
    _: <TNumber extends number>(value: TNumber) => TypeGuard<TNumber>;
    Range: <TMin extends number, TMax extends number>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Number>;
    String: TypeGuard<string> & {
        _: <TNumber_1 extends number>(value: TNumber_1) => TypeGuard<`${TNumber_1}`>;
        Range: <TMin_1 extends number, TMax_1 extends number>(minValue: TMin_1, maxValue: TMax_1) => TypeGuard<T.Number>;
    };
};
export { Number };
export default Number;
