import * as T from 'lib/Type';
interface Constructor<TInterface, TArgs extends T.Tuple = T.Tuple> {
    new (...args: TArgs): TInterface;
    prototype: TInterface;
}
export { Constructor };
