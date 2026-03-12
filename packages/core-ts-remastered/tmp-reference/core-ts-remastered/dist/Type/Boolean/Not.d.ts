import { Boolean } from 'lib/Type/Boolean/Boolean';
declare type Not<T0 extends Boolean> = ({
    0: 1;
    1: 0;
}[T0]);
export { Not };
