import { Boolean } from 'lib/Type/Boolean/Boolean';
declare type Xor<T0 extends Boolean, T1 extends Boolean> = ({
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 0;
    };
}[T0][T1]);
export { Xor };
