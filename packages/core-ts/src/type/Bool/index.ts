const BoolSymbol = Symbol('Bool');
type BoolSymbol = typeof BoolSymbol;
interface TBool<Ts extends boolean[]> {
  [BoolSymbol]?: Ts;
}
type Bool<T extends boolean = boolean> = T & TBool<boolean extends T ? [] : [T]>;

export {Bool}