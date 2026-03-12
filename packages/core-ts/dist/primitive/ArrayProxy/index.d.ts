export * from 'lib/primitive/ArrayProxy/impl';
import { $ArrayProxy as ArrayProxy } from 'lib/primitive/ArrayProxy/impl';
import { $Class } from 'lib/class';
interface ArrayProxyES6<T0> extends ArrayProxy<T0> {
}
declare class ArrayProxyES6<T0> {
    constructor(array?: T0[]);
    static innerClone: () => typeof ArrayProxyES6;
}
type ArrayProxyES6Class = (typeof ArrayProxyES6 & $Class<ArrayProxy<unknown>, any[]> & {
    clone: () => ArrayProxyES6Class;
});
type $ArrayProxyES6<T0> = ArrayProxyES6<T0>;
declare let $ArrayProxyES6: ArrayProxyES6Class;
export { $ArrayProxyES6 as $Array, $ArrayProxyES6 as Array };
