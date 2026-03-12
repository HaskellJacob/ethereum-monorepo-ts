export * as Number from '@jacob-haskell-curry/core/type-plus/Number'
export * as Object from '@jacob-haskell-curry/core/type-plus/Object'
export * from '@jacob-haskell-curry/core/type'

import * as TP from '@jacob-haskell-curry/core/type-plus'
import * as T from '@jacob-haskell-curry/core/type'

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
T.Number.abs = TP.Number.abs;
T.Object.assign = TP.Object.assign;
T.Object.hasKeys = TP.Object.hasKey;
T.Object.keys = TP.Object.keys;
T.Object.map = TP.Object.map;