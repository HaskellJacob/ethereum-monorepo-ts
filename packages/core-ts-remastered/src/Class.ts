import * as $ from 'lib/$0'
import * as T from 'lib/type'

interface ClassInternalKeys {
  readonly Class: unique symbol;
  readonly ctor: unique symbol;
  readonly id: unique symbol;
  readonly superClasses: unique symbol;
}
const ClassInternalKeys = {
  Class: Symbol(),
  ctor: Symbol(),
  id: Symbol(),
  superClasses: Symbol(),
} as ClassInternalKeys;
let _ = ClassInternalKeys;

declare namespace Class {
  type TInstance<TClass> = TClass extends Class<infer TInstance, T.Any> ? TInstance : never;

  type TArgs<TClass> = TClass extends Class<T.Any, infer TArgs> ? TArgs : never;

  interface Instance {}

  interface Constructor<
    TInstance extends Instance, 
    TArgs extends T.Any[]
  > {
    (this: TInstance, ...args: TArgs): TInstance | void;
  }

  interface Mixin<
    TInstance extends Instance = Instance
  > extends Class<TInstance, []> {}

  type Prototype<
    TInstance extends Instance, 
    TArgs extends T.Any[]
  > = TInstance & {
    constructor: Class<TInstance, TArgs>;
  };
  type e<TClasses extends Class[]> = T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? Class.TInstance<TClass> : never : never>;
  type b = e<Class[]>;
  type Intersect<TClasses extends Class[]> = (
    Class<
      T.Any.Cast<
        T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? Class.TInstance<TClass> : never : never>, 
        Instance
      >
    >
  );

  interface Transformer<
    TClass extends Class = Class<T.Any>
  > {
    <TSubClass extends TClass>(Class: TSubClass): TSubClass;
  }
}
interface Class<
  TInstance extends Instance = Instance,
  TArgs extends T.Any[] = T.Any[]
> {
  new (...args: TArgs): TInstance;
  (this: TInstance, ...args: TArgs): TInstance | void;
  prototype: Class.Prototype<TInstance, TArgs>;

  [_.Class]: true;
  [_.ctor]: Constructor<TInstance, TArgs>;
  [_.id]: symbol;
  [_.superClasses]: Class[];

  Class: <TInternalKey extends keyof (typeof _)>(this: this, key: TInternalKey) => this[(typeof _)[TInternalKey]];
  invoke: (this: Class<TInstance, TArgs>, thisArg: TInstance) => void;
  isInvoked: (this: Class<TInstance, TArgs>, thisArg: TInstance) => T.Bool;
  //clone: (this: Class<TInstance, TArgs>) => [other: Class<TInstance, TArgs>][0];
  clone: (this: this) => [other: this][0];
}
class Class<
  TInstance extends Instance,
  TArgs extends T.Any[]
> {
  constructor(ctor: Constructor<TInstance, TArgs>) {
    let thisClassThunk: () => Class<TInstance, TArgs>;
    thisClassThunk = () => {
      let thisClass: Class<TInstance, TArgs>;
      thisClass = (
        $.applyL(ctor)
        ($.applyR(ctor => $.create<typeof ctor>(
          function (this, ...args) {
            if (!thisClass.isInvoked(this)) {
              thisClass.invoke(this);
              let ret = new $.Function(ctor).apply(this, args);
              if (ret) {
              //if (typeof ret === 'object' || typeof ret === 'function') {
                return ret;
              }
            }
          }
        )))
        ($.applyR(ctor => ctor as Class<TInstance, TArgs>))
        ($.applyR(thisClass => {
          thisClass.prototype = {
            constructor: thisClass,
          } as Class.Prototype<TInstance, TArgs>;
          thisClass[_.Class] = true;
          thisClass[_.ctor] = ctor;
          thisClass[_.id] = Symbol();
          thisClass[_.superClasses] = [];
          thisClass.invoke = function (this, thisArg) {
            let id = this[_.id];
            thisArg[id] = true;
          };
          thisClass.isInvoked = function (this, thisArg) {
            let id = this[_.id];
            return !!thisArg[id];
          };
          thisClass.Class = function (this, key) {
            return this[_[key]];
          }
          thisClass.clone = function (this) {
            let other = thisClassThunk();
            let constructor = other.prototype.constructor;
            $.T.Object.assign(other.prototype, this.prototype);
            other.prototype.constructor = constructor;
            return other;
          }
          return thisClass;
        }))
        (_ => _)
      );
      return thisClass;
    };
    return thisClassThunk();
  }

  static extend = (
    <TSuperClasses extends Class[]>(...superClasses: TSuperClasses) =>
    <TInstance extends Class.TInstance<Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>(ctor: Constructor<TInstance, TArgs>) =>
    (...ctorArgs: {[I in keyof TSuperClasses]: (args: TArgs) => Class.TArgs<TSuperClasses[I]>}):
    Class<TInstance, TArgs> => {
      if (superClasses.length != ctorArgs.length)
        throw new Error();
      let nextCtor: Constructor<TInstance, TArgs>;
      nextCtor = function (this, ...args) {
        superClasses.forEach((superClass, i) => {
          new $.Function(superClass).apply(this, ctorArgs[i](args));
        });
        let ret = new $.Function(ctor).apply(this, args);
        if (ret) {
          return ret;
        }
      };
      let subClass = new Class(nextCtor);
      superClasses.forEach(superClass => {
        $.T.Object.assign(subClass.prototype, superClass.prototype);
      });
      //$.T.Object.assign(subClass.prototype, ctor.prototype);
      subClass.prototype.constructor = subClass;
      subClass[_.superClasses].push(...superClasses);
      return subClass;
    }
  );

  static override = (
    <TInstance extends Instance, TArgs extends T.Any[], TKey extends keyof TInstance>(aClass: Class<TInstance, TArgs>, key: TKey) =>
    (transform: TInstance[TKey] extends T.Function ? (method: TInstance[TKey]) => [newMethod: TInstance[TKey]][0] : never):
    Class<TInstance, TArgs> =>
    $.applyL(aClass)
    (aClass => {
      (aClass.prototype[key] as TInstance[TKey]) = transform(aClass.prototype[key] as TInstance[TKey]);
      return aClass;
    })
  );

  static clone = (
    <TInstance extends Instance, TArgs extends T.Any[]>(
      From: Class<TInstance, TArgs>, To: Class<TInstance, TArgs>
    ): void => {
      let constructor = To.prototype.constructor;
      $.T.Object.assign(To.prototype, From.prototype);
      To.prototype.constructor = constructor;
    }
  );

  static mixin = (
    <TMixinClasses extends Class.Mixin[]>(...mixinClasses: TMixinClasses) =>
    <TSuperClass extends Class>(superClass: TSuperClass):
    Class<
      Class.TInstance<Class.Intersect<TMixinClasses>> & Class.TInstance<TSuperClass>, 
      Class.TArgs<TSuperClass>
    > => {
      let subClass = new Class<Class.TInstance<Class.Intersect<TMixinClasses>> & Class.TInstance<TSuperClass>, Class.TArgs<TSuperClass>>(
        function (this, ...args) {
          let ret = new $.Function(superClass).apply(this, args);
          if (ret) {
            return ret as Class.TInstance<Class.Intersect<TMixinClasses>> & Class.TInstance<TSuperClass>;
          }
          for (let i = 0, n = mixinClasses.length; i ^ n; i++) {
            let mixinClass = mixinClasses[i];
            ret = new $.Function(mixinClass).apply(this, []);
            if (ret) break;
          }
          if (ret)
            return ret as Class.TInstance<Class.Intersect<TMixinClasses>> & Class.TInstance<TSuperClass>;
          /*mixinClasses.forEach(mixinClass => {
            new $.Function(mixinClass).apply(this, []);
          });*/
        }
      );
      $.T.Object.assign(subClass.prototype, superClass.prototype);
      mixinClasses.forEach(mixinClass => {
        $.T.Object.assign(subClass.prototype, mixinClass.prototype);
      });
      subClass.prototype.constructor = subClass;
      return subClass;
    }
  );

  /* example
   static toLowerCase = $.Class.es6ify_transformer(StringKind)(StringES5.toLowerCase());
   */
  static es6ify_transformer = (
    <TClassES6s extends (new (...args: T.Any[]) => T.Any)[]>(...ClassES6s: TClassES6s) =>
    (transformer: Class.Transformer) =>
    <TClass extends T.Any.IntersectUnion<TClassES6s[T.Int]>>(Class: TClass):
    TClass => 
    $.placeholder<<TClass extends T.Any.IntersectUnion<TClassES6s[T.Int]>>(Class: TClass) => TClass>(transformer)(Class)
  );
}

import Instance = Class.Instance;
import Constructor = Class.Constructor;

export {Class}
export default Class;