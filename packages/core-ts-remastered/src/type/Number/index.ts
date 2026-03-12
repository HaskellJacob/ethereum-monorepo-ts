type Number = number;
declare namespace Number {
  type String = string;
  namespace String {
    type _<TNumber extends Number> = `${TNumber}`;
  }
}
interface NumberMethods {}
let Number = {} as NumberMethods;

export {Number, NumberMethods}