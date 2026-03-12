import Rule from 'lib/StringParser/Rule';
import { T } from '@packages/core';
declare type Type<T> = T;
declare type Address = 'address';
declare type Bytes = 'bytes';
declare type String = 'string';
declare type Tuple = Abi[];
declare type Primitive = Address | Bytes | String | Tuple;
declare type Abi = DynamicArray | StaticArray | Primitive;
interface DynamicArray extends Type<[T.String, T.Int, Primitive]> {
}
interface StaticArray extends Type<[T.String, Primitive]> {
}
declare let Abi: Rule<T.Any, Abi>;
export { Abi };
export default Abi;
