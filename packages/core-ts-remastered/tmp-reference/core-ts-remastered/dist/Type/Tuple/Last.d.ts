import { Tuple } from 'lib/Type/Tuple';
declare type Last<TTuple extends Tuple> = ({
    0: Tuple.Head<TTuple>;
    1: Last<Tuple.Tail<TTuple>>;
    2: never;
}[(Tuple.HasHead<TTuple> extends 0 ? 2 : Tuple.HasTail<TTuple>)]);
export { Last };
