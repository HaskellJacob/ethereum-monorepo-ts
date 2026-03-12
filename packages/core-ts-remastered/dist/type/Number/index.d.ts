type Number = number;
declare namespace Number {
    type String = string;
    namespace String {
        type _<TNumber extends Number> = `${TNumber}`;
    }
}
interface NumberMethods {
}
declare let Number: NumberMethods;
export { Number, NumberMethods };
