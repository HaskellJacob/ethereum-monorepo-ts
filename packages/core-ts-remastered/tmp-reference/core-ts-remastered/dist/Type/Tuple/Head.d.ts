import { Tuple } from 'lib/Type/Tuple';
declare type Head<TTuple extends Tuple> = ({
    0: never;
    1: ((...args: TTuple) => any) extends ((head: infer THead, ...args: Tuple) => any) ? THead : never;
}[Tuple.HasHead<TTuple>]);
export { Head };
