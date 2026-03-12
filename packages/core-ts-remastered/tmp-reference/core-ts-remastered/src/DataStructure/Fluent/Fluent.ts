import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'

interface FluentSymbols {
  readonly Fluent: unique symbol;
  readonly echoName: unique symbol;
}
const FluentSymbols = {
  Fluent: Symbol('Fluent'),
  echoName: Symbol('name'),
} as FluentSymbols;
let _ = FluentSymbols;

declare namespace Fluent {
  interface Class {
    [_.Fluent]: true;
  }
  interface Template<TFluent extends Fluent.Class> extends Fluent.Class {
    Fluent: <TName extends keyof (typeof _)>(this: TFluent, name: TName) => Fluent[(typeof _)[TName]];
    fluent: <TFunction extends T.Function>(this: TFluent, method: TFunction) => (...args: T.Function.Args<TFunction>) => TFluent;
    bind: <TFunction extends T.Function>(this: TFluent, method: TFunction) => (...args: T.Function.Args<TFunction>) => T.Function.Ret<TFunction>;
  }
  type Constructor = C.Class<Fluent> & C.Class<{}, []>;
  interface Static {
    isCanonical: (target: T.Any) => target is Fluent;
  }
  namespace Base {
    interface Template<TFluent extends Fluent.Class = Fluent> 
    extends
    Fluent.Class {
      newFluent: () => Fluent;
    }
  }
  interface Base extends Base.Template {}
}
interface Fluent 
extends Fluent.Template<Fluent>, Fluent.Base {
  [_.echoName]: (this: Fluent) => void;
}
let FluentMixin = new C.Mixin<
  C.Class<Fluent>, 
  C.Class<Fluent.Base>
>((SuperClass, enhanceThis) => {
  let Fluent = new C.Class<Fluent>(function (this) {
    this[_.Fluent] = true;
  });
  Fluent.prototype[_.echoName] = function (this) {
    console.log('Fluent');
  };
  Fluent.prototype.Fluent = function (this, name) {
    return this[_[name]];
  };
  Fluent.prototype.fluent = function (this, method) {
    return (...args) => {
      new C.Fn(method).apply(this, args);
      return this;
    };
  };
  Fluent.prototype.bind = function (this, method) {
    return (...args) => (
      new C.Fn(method).apply(this, args)
    );
  };
  return Fluent;
});
let FluentBase = new C.Class<Fluent.Base, []>(function (this) {});
FluentBase.prototype.newFluent = () => (
  new Fluent
);
let Fluent = (function (): Fluent.Constructor & Fluent.Static {
  let Fluent = (
    C.mix(FluentBase)
    .with(FluentMixin)
    .Class()
  ) as Fluent.Constructor;
  let isCanonical: Fluent.Static['isCanonical'];
  isCanonical = (target): target is Fluent => (
    target !== undefined && target !== null && !!target[_.Fluent]
  );
  return P.Object.assign(Fluent, {
    isCanonical,
  });
})();

export {Fluent, FluentMixin, FluentSymbols}