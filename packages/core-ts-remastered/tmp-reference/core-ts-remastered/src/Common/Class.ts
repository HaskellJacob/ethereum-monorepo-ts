import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Object} from 'lib/Primitive/Object'
import {Fn} from 'lib/Common/Fn'

interface ClassSymbols {
  readonly Class: unique symbol;
  readonly inherit: unique symbol;
}
const ClassSymbols = {
  Class: Symbol('Class'),
  inherit: Symbol('inherit'),
} as ClassSymbols;
let _ = ClassSymbols;

declare namespace Class {
  type TInterface<TClass> = TClass extends Class<infer TInterface, T.Any> ? TInterface : never;
  type TArgs<TClass> = TClass extends Class<T.Any, infer TArgs> ? TArgs : never;
  type Interface = T.Object<{}>;
  interface ConstructorFunction<TInterface extends Class.Interface, TArgs extends T.Tuple = T.Tuple> {
    (this: TInterface & {[_.Class]?: TInterface}, ...args: TArgs): TInterface | void;
  }
  type Prototype<TInterface extends Class.Interface, TArgs extends T.Tuple> = TInterface & {
    constructor: Class<TInterface, TArgs>;
  };
  type Intersect<TClasses extends Class[]> = (
    Class<T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? Class.TInterface<TClass> : never : never> & Class.Interface> & {}
  );
}
interface Class<TInterface = Class.Interface, TArgs extends T.Tuple = T.Tuple> {
  new(...args: TArgs): TInterface;
  (...args: TArgs): void;
  prototype: Class.Prototype<TInterface, TArgs>;
  [_.inherit]: (prototype: TInterface) => T.Object.Partial<TInterface>;
  
  extend: (
    <TSuperClasses extends Class[]>(this: Class<TInterface, TArgs>, ...SuperClasses: TSuperClasses) => (
      (...makeSuperArgs: {[I in keyof TSuperClasses]: (args: TArgs) => Class.TArgs<TSuperClasses[I]>}) => 
      Class<Class.TInterface<Class.Intersect<TSuperClasses>> & TInterface, TArgs>
    )
  );
  clone: () => this;
  mutate: (this: this, callback: (ThisClass: this) => void) => this;
}
class Class<TInterface, TArgs extends T.Tuple> {
  constructor(
    constructorFn: Class.ConstructorFunction<TInterface, TArgs>, 
    inherit: Class<TInterface, TArgs>[typeof _['inherit']] = _ => _
  ) {
    let ClassSymbol: typeof _['Class'] = Symbol('Class') as typeof _['Class'];
    let instance: Class<TInterface, TArgs>;
    let instanceThunk: () => Class<TInterface, TArgs>;
    instanceThunk = () => (
      U.apply(U.create<typeof constructorFn>(function (this, ...args) {
        let cachedInstance = this[ClassSymbol];
        if (cachedInstance === undefined) {
          cachedInstance = new Fn(constructorFn).apply(this, args) as (typeof this)[typeof _['Class']];
          if (cachedInstance === undefined) {
            cachedInstance = this[ClassSymbol] = this;
          }
        }
        return cachedInstance;
      }) as Class<TInterface, TArgs>)
      (U.apply_(ThisClass => {
        ThisClass.prototype = {} as Class.Prototype<TInterface, TArgs>;
        ThisClass.prototype.constructor = ThisClass;
        ThisClass[_.inherit] = inherit;
        return ThisClass;
      }))
      (ThisClass => {
        ThisClass.extend = function (this, ...SuperClasses) {
          type TSuperClasses = typeof SuperClasses;
          type TSuperClass = Class.Intersect<TSuperClasses>;
          type TSuperInterface = Class.TInterface<TSuperClass>;
          return (...makeSuperArgs) => {
            let NewClass = (
              Class.extend(...SuperClasses)((...SuperClasses) => (
                Class.extend(this.prototype.constructor)(ThisClass => (
                  new Class<TSuperInterface & TInterface, TArgs>(
                    function (this, ...args) {
                      SuperClasses.forEach((SuperClass, iSuperClass) => {
                        let superArgs = makeSuperArgs[iSuperClass as keyof TSuperClasses](args);
                        new Fn(SuperClass).apply(this, superArgs);
                      });
                      new Fn(ThisClass).apply(this, args);
                    },
                    prototype => inherit(prototype) as T.Object.Partial<TSuperInterface & TInterface>
                  )
                ))
              ))
            )
            return NewClass;
          };
        };
        ThisClass.clone = instanceThunk;
        ThisClass.mutate = function (this, callback) {
          return (
            U.apply(this.clone())
            (thisClone => {
              callback(thisClone);
              thisClone.clone = U.apply(thisClone.clone)(clone => () => {
                let nextClone = clone();
                callback(nextClone);
                nextClone.clone = thisClone.clone;
                return nextClone;
              })
              return thisClone;
            })
          );
        };
        return ThisClass;
      })
    );
    instance = instanceThunk();
    //instance.clone = instanceThunk;
    return instance;
  }
  static extend: (
    <TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) =>
    <TInterface extends Class.TInterface<Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>(makeClass: (...SuperClasses: TSuperClasses) => Class<TInterface, TArgs>) =>
    Class<TInterface, TArgs>
  ) = (
    <TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) =>
    <TInterface extends Class.TInterface<Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>(makeClass: (...SuperClasses: TSuperClasses) => Class<TInterface, TArgs>) => {
      let Class = makeClass(...SuperClasses);
      let updatePrototype = (prototype: Class.Prototype<TInterface, TArgs>) => prototype;
      for (let i = 0, n = SuperClasses.length; i ^ n; i++) {
        let SuperClass = SuperClasses[i];
        updatePrototype = U.apply(updatePrototype)(updatePrototype => prototype => updatePrototype(
          Object.deepMerge({}, SuperClass.prototype, prototype) as typeof prototype
        ));
      }
      Class.prototype = updatePrototype(Class.prototype);
      Class.prototype.constructor = Class;
      Class.clone = U.apply(Class.clone)(clone => () => {
        let ClassClone = clone();
        ClassClone.prototype = updatePrototype(ClassClone.prototype);
        ClassClone.prototype.constructor = ClassClone;
        ClassClone.clone = Class.clone;
        return ClassClone;
      });
      return Class;
    }
  );
  /** deprecated */
  static mixin: (
    <TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) =>
    <TInterface extends Class.TInterface<Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>(Class: Class<TInterface, TArgs>) =>
    Class<TInterface, TArgs>
  ) = (
    <TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) =>
    <TInterface extends Class.TInterface<Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>(Class: Class<TInterface, TArgs>) => {
      let updatePrototype = (prototype: Class.Prototype<TInterface, TArgs>) => prototype;
      for (let i = 0, n = SuperClasses.length; i ^ n; i++) {
        let SuperClass = SuperClasses[i];
        updatePrototype = U.apply(updatePrototype)(updatePrototype => prototype => updatePrototype(
          Object.deepMerge({}, SuperClass[_.inherit](SuperClass.prototype), prototype) as typeof prototype
        ));
      }
      Class.prototype = updatePrototype(Class.prototype);
      Class.prototype.constructor = Class;
      return Class;
    }
  );
}

export {Class, ClassSymbols}