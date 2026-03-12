import * as api from 'lib/Type/Boolean/api';
declare type Boolean = 0 | 1;
declare namespace Boolean {
    type And<T0 extends Boolean, T1 extends Boolean> = api.And<T0, T1>;
    type Or<T0 extends Boolean, T1 extends Boolean> = api.Or<T0, T1>;
    type Xor<T0 extends Boolean, T1 extends Boolean> = api.Xor<T0, T1>;
    type Not<T0 extends Boolean> = api.Not<T0>;
}
export { Boolean };
