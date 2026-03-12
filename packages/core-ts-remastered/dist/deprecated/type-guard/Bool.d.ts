import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Bool: TypeGuard<boolean> & {
    _: <T extends boolean>(value: T) => TypeGuard<T>;
};
export { Bool };
export default Bool;
