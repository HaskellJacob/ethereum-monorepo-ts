const StringSymbol = Symbol('String');
type StringSymbol = typeof StringSymbol;
interface TString<Ts extends string[]> {
  //[StringSymbol]?: Ts;
}
type String<T extends string = string> = T & TString<string extends T ? [] : [T]>;

export {String}