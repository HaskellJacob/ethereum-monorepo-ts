import * as T from 'lib/type';
declare const TypeGuardSymbol: unique symbol;
declare let newTypeGuard: (<T0>(validate: (target: T.Any, success: () => TypeGuard.ValidationResult.Success, error: (value?: T.Any) => TypeGuard.ValidationResult.Error) => [result: TypeGuard.ValidationResult][0], guard: (target: T.Any) => target is T0, tag: (depth: T.Int) => T.Any[], parse?: (target: T.Any) => T0) => TypeGuard<T0>);
declare let isTypeGuard: (value: T.Any) => value is TypeGuard;
interface TypeGuard<T0 = unknown> {
    (target: T.Any): target is T0;
    [TypeGuardSymbol]: true;
    tag: (depth: T.Int) => T.Any[];
    validate: (target: T.Any) => [result: TypeGuard.ValidationResult][0];
    toString: () => T.String;
    parse: (target: T.Any) => T0;
}
declare namespace TypeGuard {
    type TValue<TTypeGuard> = TTypeGuard extends TypeGuard<infer T0> ? T0 : never;
    namespace ValidationResult {
        interface Success<T0 = T.Any> {
            type: 'success';
            value?: T0;
        }
        interface Error<T1 = T.Any> {
            type: 'error';
            value?: T1;
            stackTrace: {
                tag: T.Any[];
                value: T.Any;
                path: (keyof T.Any)[];
            };
        }
    }
    type ValidationResult<T0 = T.Any, T1 = T.Any> = ValidationResult.Success<T0> | ValidationResult.Error<T1>;
}
export { TypeGuard, TypeGuardSymbol, newTypeGuard, isTypeGuard };
