import {Tuple} from 'lib/Type/Tuple'

type Tail<TTuple extends Tuple> = (
  {
    0: never;
    1: Tuple<[]>;
    2: ((...args: TTuple) => any) extends ((head: any, ...args: infer TTail) => any) ? Tuple<TTail> : never;
  }[(
    Tuple.Size<TTuple> extends 0 ? 
    0 : 
    Tuple.Size<TTuple> extends 1 ? 
    1 : 
    2
  )]
);

export {Tail}