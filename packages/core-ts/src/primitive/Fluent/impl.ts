import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {$Class} from 'lib/class'
import {$Fn} from 'lib/function'
import {$Mixin} from 'lib/mixin'
import {
  $placeholder,
  $applyL,
  $applyR,
  $call,
  $cast,
} from 'lib/common'
import {$trampoline} from 'lib/trampoline'

interface $FluentSymbol {
  readonly Fluent: unique symbol;
}
const $FluentSymbol = {
  Fluent: Symbol('Fluent'),
} as $FluentSymbol;
let _ = $FluentSymbol;

declare namespace $Fluent_1 {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Fluent extends $Fluent_1.Kind, T0> = KindToHKT<T0>[Fluent];

  interface Template<
    Fluent extends $Fluent_1.Kind,
    T0
  > {
    [_.Fluent]: true;
    $Fluent: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<Fluent, T0>[(typeof _)[TPrivateKey]];
    fluent: <TFn extends T.Fn>(method: TFn) => (...args: T.Fn.Args<TFn>) => HKT<Fluent, T0>;
    bind: <TFn extends T.Fn>(method: TFn) => (...args: T.Fn.Args<TFn>) => T.Fn.Ret<TFn>;
  }

  namespace Super {
    interface Template<
      Array extends $Fluent_1.Kind, 
      T0
    > {
    }
  }

  namespace Sub {
    interface Template<
      Fluent extends $Fluent_1.Kind, 
      T0
    >
    extends
    $Fluent_1.Super.Template<Fluent, T0>,
    $Fluent_1.Template<Fluent, T0> {
    }
  }
}
interface $Fluent_1<T0>
extends
$Fluent_1.Sub.Template<'Fluent_1', T0> {
}
let $Fluent_1_Mixin = (
  <Fluent extends $Fluent_1.Kind, T0>() =>
  new $Mixin<$Fluent_1.Template<Fluent, T0>, $Fluent_1.Super.Template<Fluent, T0>>(
    new $Class(function (this) {
      this[_.Fluent] = true;
    }),
    $Fluent => {
      $Fluent.prototype.$Fluent = function (this: $Fluent_1.HKT<Fluent, T0>, key) {
        return this[_[key]];
      };
      $Fluent.prototype.fluent = function (this: $Fluent_1<T0>, method) {
        return (...args) => (
          new $Fn(method).apply(this, args),
          $cast(this)
        );
      };
      $Fluent.prototype.bind = function (this: $Fluent_1<T0>, method) {
        return (...args) => (
          new $Fn(method).apply(this, args)
        );
      };
      return $Fluent;
    }
  )
);

export {
  $Fluent_1, $Fluent_1_Mixin,
  $FluentSymbol,
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'Fluent_1': $Fluent_1<T0>;
      'Fluent_1 T0': $Fluent_1<T0>;
    }
  }
}