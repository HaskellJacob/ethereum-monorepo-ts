import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Int: TypeGuard<number> & {
    _: <TInt extends number>(value: TInt) => TypeGuard<TInt>;
    Range: <TMin extends number, TMax extends number>(minValue: TMin, maxValue: TMax) => TypeGuard<T.Int>;
    String: TypeGuard<string> & {
        _: <TInt_1 extends number>(value: TInt_1) => TypeGuard<`${TInt_1}`>;
        Range: <TMin_1 extends number, TMax_1 extends number>(minValue: TMin_1, maxValue: TMax_1) => TypeGuard<T.Int>;
    };
};
export { Int };
export default Int;
