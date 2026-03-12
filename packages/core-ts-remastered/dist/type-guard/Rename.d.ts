import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Rename: (tag: TypeGuard.Tag, fullTag: TypeGuard.FullTag) => <T0>(guard: TypeGuard<T0>) => TypeGuard<T0>;
export { Rename };
export default Rename;
