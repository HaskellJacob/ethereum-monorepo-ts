import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let String: TypeGuard<string> & {
    _: <T extends string>(value: T) => TypeGuard<T>;
};
export { String };
export default String;
