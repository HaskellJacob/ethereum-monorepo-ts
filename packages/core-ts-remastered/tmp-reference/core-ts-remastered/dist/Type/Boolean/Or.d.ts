import { Boolean } from 'lib/Type/Boolean/Boolean';
declare type Or<T0 extends Boolean, T1 extends Boolean> = ({
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[T0][T1]);
export { Or };
