import * as $ from 'lib/$1';
import Instance = $.Class.Instance;
interface MixinInternalKeys {
    readonly TMixinInstance: unique symbol;
    readonly TSuperInstance: unique symbol;
}
declare const MixinInternalKeys: MixinInternalKeys;
declare let _: MixinInternalKeys;
interface Mixin<TMixinInstance extends Instance = Instance, TSuperInstance extends Instance = Instance> {
    <TSuperClass extends $.Class<TSuperInstance>>($superClass: TSuperClass): $.Class<$.Class.TInstance<TSuperClass> & TMixinInstance, $.Class.TArgs<TSuperClass>>;
    [_.TMixinInstance]?: TMixinInstance;
    [_.TSuperInstance]?: TSuperInstance;
    Class: $.Class.Mixin<TSuperInstance & TMixinInstance>;
}
declare class Mixin<TMixinInstance extends Instance, TSuperInstance extends Instance> {
    constructor(mixinClass: $.Class.Mixin<TSuperInstance & TMixinInstance>, enhance?: (_: typeof mixinClass) => typeof mixinClass);
    static identity: <TSuperInstance_1 extends $.Class.Instance>() => Mixin<{}, TSuperInstance_1>;
    static compose: (<T1MixinInstance extends Instance, T1SuperInstance extends Instance>(Mixin1: Mixin<T1MixinInstance, T1SuperInstance>) => <T0MixinInstance extends Instance, T0SuperInstance extends Instance>(Mixin0: Mixin<T0MixinInstance, T0SuperInstance>) => [
        Mixin2: (T0MixinInstance & T0SuperInstance) extends T1SuperInstance ? Mixin<T0MixinInstance & T1MixinInstance, T0SuperInstance> : unknown
    ][0]);
}
export { Mixin };
export default Mixin;
