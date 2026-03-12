import { $Class, $Interface } from 'lib/class';
interface $Mixin<TThis extends $Interface, TSuper extends $Interface = $Interface> {
    <TSuperClass extends $Class<TSuper>>($superClass: TSuperClass): $Class<$Class.TInterface<TSuperClass> & TThis, $Class.TArgs<TSuperClass>>;
}
declare class $Mixin<TThis extends $Interface, TSuper extends $Interface> {
    constructor($class: $Class<TSuper & TThis, []>, enhance$class?: (_: typeof $class) => typeof $class);
}
export { $Mixin };
