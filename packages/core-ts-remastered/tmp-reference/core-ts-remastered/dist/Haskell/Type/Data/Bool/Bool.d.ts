import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/Bool/TypeClass';
interface BoolSymbols {
    readonly Bool: unique symbol;
    readonly True: unique symbol;
    readonly False: unique symbol;
}
declare const BoolSymbols: BoolSymbols;
declare let _: BoolSymbols;
declare namespace Bool {
    interface Class {
        [_.Bool]: true;
        [_.True]: T.Bool;
        [_.False]: T.Bool;
    }
    interface KindToHKT {
    }
    type Kind = keyof KindToHKT;
    type HKT<Bool extends Bool.Kind> = KindToHKT[Bool];
    interface Template<Bool extends Bool.Kind> extends Bool.Class {
        Bool: <TName extends keyof (typeof _)>(this: HKT<Bool>, name: TName) => Template<Bool>[(typeof _)[TName]];
        cata: <T0, T1>(this: HKT<Bool>, fs: {
            True: () => T0;
            False: () => T1;
        }) => T0 | T1;
        and: (this: HKT<Bool>, other: HKT<Bool>) => [new: HKT<Bool>][0];
        or: (this: HKT<Bool>, other: HKT<Bool>) => [new: HKT<Bool>][0];
        xor: (this: HKT<Bool>, other: HKT<Bool>) => [new: HKT<Bool>][0];
        not: (this: HKT<Bool>) => [new: HKT<Bool>][0];
    }
    namespace Base {
        interface Template<Bool extends Bool.Kind> extends T.Object.Pick<Bool.Template<Bool>, typeof _['True'] | typeof _['False']> {
            newTrue: () => HKT<Bool>;
            newFalse: () => HKT<Bool>;
        }
    }
    interface Base extends Base.Template<Bool.Kind> {
    }
    type Constructor = C.Class<Bool> & C.Class<{}, [type: 'True' | 'False']>;
    interface Static {
        Base: C.Class<Bool.Base, [type: 'True' | 'False']>;
        True: () => Bool;
        False: () => Bool;
        and: (_: Bool) => (_: Bool) => Bool;
        or: (_: Bool) => (_: Bool) => Bool;
        xor: (_: Bool) => (_: Bool) => Bool;
        not: (_: Bool) => Bool;
        TypeClass: typeof TypeClass;
    }
}
interface Bool extends Bool.Template<'Data.Bool'>, Bool.Base.Template<'Data.Bool'> {
}
declare let BoolMixin: C.Mixin<C.Class<Bool, any[]>, C.Class<Bool.Base, any[]>>;
declare let Bool: C.Class<Bool, any[]> & C.Class<{}, [type: "True" | "False"]> & Bool.Static;
export { Bool, BoolMixin, BoolSymbols };
declare module 'lib/Haskell/Type/Data/Bool/Bool' {
    namespace Bool {
        interface KindToHKT {
            ['Data.Bool']: Bool;
        }
    }
}
