export * as Number from '@jacob-haskell-curry/core/type-plus/Number';
export * as Object from '@jacob-haskell-curry/core/type-plus/Object';
export * from '@jacob-haskell-curry/core/type';
import * as TP from '@jacob-haskell-curry/core/type-plus';
declare module '@jacob-haskell-curry/core/type' {
    interface NumberMethods {
        abs: typeof TP.Number['abs'];
    }
    interface ObjectMethods {
        assign: typeof TP.Object['assign'];
        hasKeys: typeof TP.Object['hasKey'];
        keys: typeof TP.Object['keys'];
        map: typeof TP.Object['map'];
    }
}
