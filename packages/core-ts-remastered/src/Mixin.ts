import * as $ from 'lib/$1'
import * as T from 'lib/type'

import Instance = $.Class.Instance;

interface MixinInternalKeys {
  readonly TMixinInstance: unique symbol;
  readonly TSuperInstance: unique symbol;
}
const MixinInternalKeys = {
  TMixinInstance: Symbol(),
  TSuperInstance: Symbol(),
} as MixinInternalKeys;
let _ = MixinInternalKeys;

interface Mixin<
  TMixinInstance extends Instance = Instance,
  TSuperInstance extends Instance = Instance
> {
  <TSuperClass extends $.Class<TSuperInstance>>($superClass: TSuperClass): 
  $.Class<$.Class.TInstance<TSuperClass> & TMixinInstance, $.Class.TArgs<TSuperClass>>;

  [_.TMixinInstance]?: TMixinInstance;
  [_.TSuperInstance]?: TSuperInstance;
  Class: $.Class.Mixin<TSuperInstance & TMixinInstance>;
}
class Mixin<
  TMixinInstance extends Instance,
  TSuperInstance extends Instance
> {
  constructor(mixinClass: $.Class.Mixin<TSuperInstance & TMixinInstance>, enhance: (_: typeof mixinClass) => typeof mixinClass = _ => _) {
    let f = (
      (superClass => {
        type TSuperClass = typeof superClass;
        type TSuperInstance = $.Class.TInstance<TSuperClass>;
        let subClass = $.Class.mixin(enhance(mixinClass))(superClass) as $.Class<TSuperInstance & TMixinInstance, $.Class.TArgs<TSuperClass>>;
        return subClass;
      }) as Mixin<TMixinInstance, TSuperInstance>
    );
    return 0 ||
    $.T.Object.assign(
      f,
      $.create<{[K in keyof Mixin<TMixinInstance, TSuperInstance>]: Mixin<TMixinInstance, TSuperInstance>[K]}>({
        Class: enhance(mixinClass),
      })
    );
  }
  static identity = (
    <TSuperInstance extends Instance>():
    Mixin<{}, TSuperInstance> =>
    new Mixin(new $.Class(function (this) {}))
  );
  static compose: (
    <T1MixinInstance extends Instance, T1SuperInstance extends Instance>(Mixin1: Mixin<T1MixinInstance, T1SuperInstance>) =>
    <T0MixinInstance extends Instance, T0SuperInstance extends Instance>(Mixin0: Mixin<T0MixinInstance, T0SuperInstance>) =>
    [Mixin2:
      (T0MixinInstance & T0SuperInstance) extends T1SuperInstance ?
      Mixin<T0MixinInstance & T1MixinInstance, T0SuperInstance> :
      unknown//never
    ][0]
  ) = $.placeholder(
    (Mixin1: Mixin) =>
    (Mixin0: Mixin) =>
    new Mixin(new $.Class(function (this) {}), Class => Mixin1(Mixin0(Class)))
  );
}

export {Mixin}
export default Mixin;