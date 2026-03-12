import { Any } from 'lib/Type/Any';
import { Extend } from 'lib/Type/Any/Extend';
declare type Cast<T0 extends Any, T1 extends Any> = ({
    0: T1;
    1: T0;
}[Extend<T0, T1>]);
export { Cast };
