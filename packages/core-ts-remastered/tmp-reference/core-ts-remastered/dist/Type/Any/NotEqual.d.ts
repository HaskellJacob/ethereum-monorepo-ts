import { Any } from 'lib/Type/Any';
import { Equal } from 'lib/Type/Any/Equal';
import { Boolean } from 'lib/Type/Boolean';
declare type NotEqual<T0 extends Any, T1 extends Any> = (Boolean.Not<Equal<T0, T1>>);
export { NotEqual };
