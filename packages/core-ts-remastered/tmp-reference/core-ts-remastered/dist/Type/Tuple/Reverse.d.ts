import { Tuple } from 'lib/Type/Tuple';
declare type Reverse<TTuple extends Tuple, TNewTuple extends Tuple = Tuple<[]>> = ({
    0: TNewTuple;
    1: Reverse<Tuple.Shift<TTuple>, Tuple.Prepend<TNewTuple, Tuple.Head<TTuple>>>;
}[Tuple.HasHead<TTuple>]);
export { Reverse };
