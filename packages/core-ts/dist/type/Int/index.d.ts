import * as fn from 'lib/type/Int/function';
import * as T from 'lib/type';
declare const IntSymbol: unique symbol;
type IntSymbol = typeof IntSymbol;
interface TInt<Ts extends number[]> {
    [IntSymbol]?: Ts;
}
type Int<T extends number = number> = T & TInt<number extends T ? [] : [T]>;
declare namespace Int {
    type Range<TMin extends number, TMax extends number> = number & TInt<[TMin, TMax]> & Int;
    type String<T extends number = number> = T.String<number extends T ? string : `${T}`>;
    export import Prev = fn.Prev;
}
export { Int };
