interface TString<Ts extends string[]> {
}
type String<T extends string = string> = T & TString<string extends T ? [] : [T]>;
export { String };
