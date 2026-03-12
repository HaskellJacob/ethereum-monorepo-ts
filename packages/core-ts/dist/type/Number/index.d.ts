import * as T from 'lib/type';
declare const NumberSymbol: unique symbol;
type NumberSymbol = typeof NumberSymbol;
interface TNumber<Ts extends number[]> {
    [NumberSymbol]?: Ts;
}
type Number<T extends number = number> = T & TNumber<number extends T ? [] : [T]>;
declare namespace Number {
    type Range<TMin extends number, TMax extends number> = number & TNumber<[TMin, TMax]> & Number;
    type String<T extends number = number> = T.String<number extends T ? string : `${T}`>;
}
export { Number };
