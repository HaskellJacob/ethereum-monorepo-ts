import {
  $placeholder,
  $create,
  $create_,
  $applyL,
  $applyR,
  $cast,
} from 'lib/common'
import {$Fn} from 'lib/function'
import * as TP from 'lib/type-primitive'
import * as T from 'lib/type'

interface $InterfaceSymbols {
  readonly Interface: unique symbol;
}
const $InterfaceSymbols = {
  Interface: Symbol('$Interface.Interface'),
} as $InterfaceSymbols;

interface $ClassSymbols {
  readonly Class: unique symbol;
  readonly ctr: unique symbol;
  readonly id: unique symbol;
}
const $ClassSymbols = {
  Class: Symbol('$Class.Class'),
  ctr: Symbol('$Class.ctr'),
  id: Symbol('$Class.id'),
} as $ClassSymbols;
let _ = $ClassSymbols;

interface $Interface {
  //[$InterfaceSymbols.Interface]?: true;
}

interface $Constructor<
  TInterface extends $Interface, 
  TArgs extends T.Tuple
> {
  (this: TInterface, ...args: TArgs): TInterface | void;
}

declare namespace $Class {
  type TInterface<TClass> = TClass extends $Class<infer TInterface, T.Any> ? TInterface : never;
  type TArgs<TClass> = TClass extends $Class<T.Any, infer TArgs> ? TArgs : never;
  type Prototype<TInterface extends $Interface, TArgs extends T.Tuple> = TInterface & {
    constructor: $Class<TInterface, TArgs>;
  };
  type Intersect<TClasses extends $Class[]> = (
    $Class<T.Any.Cast<T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? $Class.TInterface<TClass> : never : never>, $Interface>>
  );
}
interface $Class<
  A extends $Interface = $Interface,
  TArgs extends T.Tuple = T.Tuple
> {
  new(...args: TArgs): A;
  (...args: TArgs): A | void;
  prototype: $Class.Prototype<A, TArgs>;

  [_.Class]: true;
  [_.ctr]: $Constructor<A, TArgs>;
  [_.id]: symbol;

  $Class: <TPrivateKey extends keyof (typeof _)>(this: this, key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
  $call: (this: $Class<A, TArgs>, thisArg: A) => void;
  $isCalled: (this: $Class<A, TArgs>, thisArg: A) => boolean;
}
class $Class<A, TArgs extends T.Tuple> {
  constructor(ctr: $Constructor<A, TArgs>) {
    let $class: $Class<A, TArgs>;
    let $classThunk: () => $Class<A, TArgs>;
    $classThunk = () => {
      let $class = (
        $applyL(
          $create<typeof ctr>(function (this, ...args) {
            if (!$class.$isCalled(this)) {
              $class.$call(this);
              let ret = new $Fn(ctr).apply(this, args);
              if (ret) {
              //if (typeof ret === 'object' || typeof ret === 'function') {
                return ret;
              }
            };
          }) as $Class<A, TArgs>
        )
        ($applyR($class => {
          $class.prototype = {
            constructor: $class,
          } as $Class.Prototype<A, TArgs>;
          $class[_.Class] = true;
          $class[_.ctr] = ctr;
          $class[_.id] = Symbol();
          $class.$call = function (this, thisArg) {
            let id = this[_.id];
            thisArg[id] = true;
          };
          $class.$isCalled = function (this, thisArg) {
            let id = this[_.id];
            return !!thisArg[id];
          };
          $class.$Class = function (this, key) {
            return this[_[key]];
          }
          return $class;
        }))
        ($class => $class)
      );
      return $class;
    };
    return $class = $classThunk();
  }
  static extend: (
    <TSuperClasses extends $Class[]>(...$superClasses: TSuperClasses) =>
    <A extends $Class.TInterface<$Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>($class: $Class<A, TArgs>) =>
    (...ctrArgs: {[I in keyof TSuperClasses]: (args: TArgs) => $Class.TArgs<TSuperClasses[I]>}) =>
    $Class<A, TArgs>
  ) = (
    <TSuperClasses extends $Class[]>(...$superClasses: TSuperClasses) =>
    <A extends $Class.TInterface<$Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>($class: $Class<A, TArgs>) => 
    (...ctrArgs: {[I in keyof TSuperClasses]: (args: TArgs) => $Class.TArgs<TSuperClasses[I]>}) => {
      if ($superClasses.length ^ ctrArgs.length) {
        throw new Error(`$superClasses.length ^ ctrArgs.length`);
      }
      let ctr: $Constructor<A, TArgs>;
      ctr = function (this, ...args) {
        $superClasses.forEach(($superClass, i) => {
          new $Fn($superClass).apply(this, ctrArgs[i](args));
        });
        let ret = new $Fn($class).apply(this, args);
        if (ret) {
          return $cast(ret);
        }
      };
      let $subClass = new $Class(ctr);
      $superClasses.forEach($superClass => {
        TP.Object.deepMerge($subClass.prototype, $superClass.prototype);
      });
      TP.Object.deepMerge($subClass.prototype, $class.prototype);
      $subClass.prototype.constructor = $subClass;
      return $subClass;
    }
  );
  static override: <TFn extends $Fn>(fn: TFn) => (define: ($super: TFn) => TFn) => TFn = (
    fn => define => (
      $applyL(fn)(define)
    )
  );
  static mixin: (
    <TSuperClass extends $Class>($superClass: TSuperClass) =>
    <TClass extends $Class<$Interface, []>>($class: TClass) =>
    $Class<$Class.TInterface<TSuperClass> & $Class.TInterface<TClass>, $Class.TArgs<TSuperClass>>
  ) = (
    <TSuperClass extends $Class>($superClass: TSuperClass) =>
    <TClass extends $Class<$Interface, []>>($class: TClass) => {
      let $newClass = new $Class<$Class.TInterface<TSuperClass> & $Class.TInterface<TClass>, $Class.TArgs<TSuperClass>>(
        function (this, ...args) {
          new $Fn($superClass).apply(this, args);
          let ret = new $Fn($class).call(this);
          if (ret) {
            return ret as $Class.TInterface<TSuperClass> & $Class.TInterface<TClass>;
          }
        }
      );
      TP.Object.deepMerge($newClass.prototype, $superClass.prototype);
      TP.Object.deepMerge($newClass.prototype, $class.prototype);
      $newClass.prototype.constructor = $newClass;
      return $newClass;
    }
  );
}

let $ES6Class: (
  <A extends $Interface>() => 
  <TClass extends new (...args: T.Any[]) => T.Any, TStatic extends T.Object.Record>($class: TClass, $static: TStatic) => 
  TClass & TStatic & $Class<A, T.Any[]>
);
$ES6Class = () => ($class, $static) => (
  TP.Object.assign($cast($class), $static)
);

export {
  $Class,
  $Interface,
  $Constructor,
  $ES6Class,
}