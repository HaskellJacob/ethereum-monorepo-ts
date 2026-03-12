import { TypeGuard } from 'lib/type-guard/type';
declare let Tuple: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<{
    [I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>;
}>;
export { Tuple };
