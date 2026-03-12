import {deepCopy} from 'lib/Util/Deep'
import {apply, apply_, create, create_} from 'lib/Util/Common'
import {Extend, UnionToIntersection, Cast, ReturnType} from 'lib/Type/Common'
import {Fn} from 'lib/Common/Fn'

interface Constructor<TClass extends {}, TArgs extends any[] = any[]> {
  (this: TClass, ...args: TArgs): void;
}
declare namespace Constructor {
  type Class<TConstructor> = TConstructor extends Constructor<infer TClass, any> ? TClass : never;
}

declare namespace Class {
  type Class<TClass> = TClass extends ClassAlias<infer TClass, any> ? TClass : never;
  type Args<TClass> = TClass extends ClassAlias<any, infer TArgs> ? TArgs : never;

  interface Constructor<TClass extends {} = {}, TArgs extends any[] = any[]> {
    new(...args: TArgs): TClass;
    (...args: TArgs): void;
    prototype: Class.Prototype<TClass, TArgs>;
    inherit: (prototype: TClass) => Partial<TClass>;
    shallowInherit: (prototype: TClass) => Partial<TClass>;
  }
  namespace Constructor {
    type Class<TConstructor> = TConstructor extends Class.Constructor<infer TClass, any> ? TClass : never;
  }

  type Prototype<TClass extends {}, TArgs extends any[]> = TClass & {
    constructor: ClassAlias<TClass, TArgs>;
  };

  type Intersect<TClasses extends ClassAlias[]> = (
    UnionToIntersection<TClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass> : never : never> & {}
  );
}

type IntersectSuperClasses<TSuperClasses extends Class[]> = (
  UnionToIntersection<TSuperClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass> : never : never> & {}
);
type ClassAlias<TClass extends {} = {}, TArgs extends any[] = any[]> = Class<TClass, TArgs>;
interface Class<TClass extends {} = {}, TArgs extends any[] = any[]> extends Class.Constructor<TClass, TArgs> {
  extend_0: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => (
    (...superArgs: {[I in keyof TSuperClasses]: Class.Args<TSuperClasses[I]>}) => 
    Class<TClass & IntersectSuperClasses<TSuperClasses>, TArgs>
  );
  extend_1: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => (
    (...makeSuperArgs: {[I in keyof TSuperClasses]: (args: TArgs) => Class.Args<TSuperClasses[I]>}) => 
    Class<TClass & IntersectSuperClasses<TSuperClasses>, TArgs>
  );
  extend_2: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => (
    (...makeSuperArgs: {[I in keyof TSuperClasses]: (args: TArgs) => Class.Args<TSuperClasses[I]>}) => 
    Class<TClass, TArgs> & UnionToIntersection<TSuperClasses[number]>
  );
  extend: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => (
    (...makeSuperArgs: {[I in keyof TSuperClasses]: (args: TArgs) => Class.Args<TSuperClasses[I]>}) => 
    TSuperClasses['length'] extends 0 ?
    never :
    TSuperClasses['length'] extends 1 ?
    this & Class<Class.Class<TSuperClasses[0]>> :
    this & Class<IntersectSuperClasses<TSuperClasses> & {}>
  );
  /*
  extend: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => (
    (...makeSuperArgs: {[I in keyof TSuperClasses]: (args: TArgs) => Class.Args<TSuperClasses[I]>}) =>
    TSuperClasses['length'] extends 1 ?
    Class<TClass, TArgs> & TSuperClasses[0] :
    Class<TClass, TArgs> & UnionToIntersection<TSuperClasses[number]>
  );
  */
}
class Class<TClass extends {}, TArgs extends any[]> {
  constructor(constructor: Constructor<TClass, TArgs>, inherit: (prototype: TClass) => Partial<TClass> = _ => _) {
    let classId = Symbol('Class');
    type TConstructor = typeof constructor;
    return (
      apply(create<TConstructor>(function (this, ...args) {
        let cachedInstance: TClass | undefined = this[classId];
        if (typeof cachedInstance === 'undefined') {
          cachedInstance = constructor.apply(this, args);
          if (typeof cachedInstance === 'undefined') {
            cachedInstance = this[classId] = this;
          }
        }
        return cachedInstance;
      }) as Class.Constructor<TClass, TArgs>)
      (apply_(constructor => {
        constructor.prototype = {} as Class.Prototype<TClass, TArgs>;
        constructor.prototype.constructor = constructor as Class<TClass, TArgs>;
        constructor.inherit = inherit;
        constructor.shallowInherit = inherit;
        return constructor;
      }))
      (apply_(constructor => constructor as Class<TClass, TArgs>))
      (thisClass => {
        thisClass.extend_0 = function (this, ...SuperClasses) {
          type TSuperClasses = typeof SuperClasses;
          type TSuperClass = UnionToIntersection<TSuperClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass>: never : never>;
          return (...superArgs) => {
            let newClass = new Class<TClass & TSuperClass, TArgs>(function (this, ...args) {
              superArgs.forEach((args, i) => {
                new Fn(SuperClasses[i]).apply(this, args);
              });
              constructor.apply(this, args);
            }, prototype => inherit(prototype) as Partial<TClass & TSuperClass>);
            newClass = Class.extend(this.prototype.constructor)(newClass);
            newClass = Class.extend(...SuperClasses)(newClass);
            return newClass;
          };
        };
        thisClass.extend_1 = function (this, ...SuperClasses) {
          type TSuperClasses = typeof SuperClasses;
          type TSuperClass = UnionToIntersection<TSuperClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass>: never : never>;
          return (...makeSuperArgs) => {
            let newClass = new Class<TClass & TSuperClass, TArgs>(function (this, ...args) {
              SuperClasses.forEach((SuperClass, i) => {
                let f = makeSuperArgs[i as keyof TSuperClasses];
                let superArgs = f(args);
                new Fn(SuperClass).apply(this, superArgs);
              });
              constructor.apply(this, args);
            }, prototype => inherit(prototype) as Partial<TClass & TSuperClass>);
            newClass = Class.extend(this.prototype.constructor)(newClass);
            newClass = Class.extend(...SuperClasses)(newClass);
            return newClass;
          };
        };
        thisClass.extend_2 = thisClass.extend_1 as typeof thisClass.extend_2;
        thisClass.extend = thisClass.extend_2 as typeof thisClass.extend;
        return thisClass;
      })
    );
  }

  static extend: (
    <TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) => 
    <TClass extends {} & UnionToIntersection<TSuperClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass>: never : never>, TArgs extends any[]>(Class: Class<TClass, TArgs>) => 
    Class<TClass, TArgs>
  ) = (...SuperClasses) => Class => {
    type TClass = Class.Class<typeof Class>;
    let updatePrototype: <TProto>(prototype: TProto) => TProto = _ => _;
    SuperClasses.forEach(SuperClass => {
      updatePrototype = apply(updatePrototype)(updatePrototype => prototype => updatePrototype(
        deepCopy(deepCopy({}, SuperClass.inherit(SuperClass.prototype)), prototype) as typeof prototype
      ));
      Class.inherit = apply(Class.inherit)(inherit => prototype => (
        deepCopy(deepCopy({}, SuperClass.inherit(prototype)), inherit(prototype)) as unknown as typeof prototype
      ));
    });
    Class.prototype = updatePrototype(Class.prototype);
    Class.prototype.constructor = Class;
    return Class;
  };
}

export { Class, Constructor }