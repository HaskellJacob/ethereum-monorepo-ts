import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'

interface TaskInternalKeys {
  readonly Task: unique symbol;
  readonly fork: unique symbol;
}
const TaskInternalKeys = {
  Task: Symbol(),
  fork: Symbol(),
} as TaskInternalKeys;
let _ = TaskInternalKeys;
type _ = typeof _;

/** 
 * T0 = TResolved,
 * T1 = TRejected
 */
declare namespace Task {
  interface KindToHKT<T0, T1> {}
  type Kind = keyof KindToHKT<T.Any, T.Any>;
  type HKT<Task extends Task.Kind, T0, T1> = KindToHKT<T0, T1>[Task];

  interface Template<
    Task extends Task.Kind,
    T0, T1
  > extends
  Task.Template.Super<Task, T0, T1>,
  Task.Template.Mixin<Task, T0, T1> {}
  namespace Template {
    interface Mixin<
      Task extends Task.Kind,
      T0, T1
    > {
      [_.Task]: true;
      [_.fork]: (
        (resolve: (value: HKT.Optional<Task, T0, T1>) => void, 
        reject: (value: T1) => void) => 
        void
      );
      Task: 
        CallMethod<
          <TKey extends keyof Mixin<Task, T0, T1>>(key: TKey) => Mixin<Task, T0, T1>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Task, T0, T1>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Task, T0, T1>};
      constructor: $.Class<HKT<Task, T0, T1>>;
      /** abstract */
      new: <T0, T1>(fork: HKT.Fork<Task, T0, T1>) => HKT<Task, T0, T1>;
      newTask: <T0, T1>(fork: HKT.Fork<Task, T0, T1>) => HKT<Task, T0, T1>;
      clone: () => HKT<Task, T0, T1>;

      resolve: (value: HKT.Optional<Task, T0, T1>) => void;
      reject: (value: T1) => void;
      fork: (
        (resolve: (value: T0) => void, reject: (value: T1) => void) => 
        HKT<Task, T0, T1>
      );
      map: (
        <T2, T3 = never>
        (morphism: (value: T0) => T2) => 
        HKT<Task, T2, T1 | T3>
      );
      flatMap: (
        <T2, T3>(
        morphism: (value: T0) => HKT<Task, T2, T3>) => 
        HKT<Task, T2, T1 | T3>
      );
    }

    interface Super<
      Task extends Task.Kind,
      T0, T1
    > {
      ctorArgs: () => [fork: HKT.Fork<Task, T0, T1>];
    }
  }

  namespace HKT {
    interface Static<
      Task extends Task.Kind,
      T0 = T.Any, T1 = T.Any
    > {
      static: Static<Task, T0, T1>;
      ES6: HKT.Static<Task, T0, T1> & {
        new <T0, T1>(fork: HKT.Fork<Task, T0, T1>): HKT<Task, T0, T1>;
        <T0, T1>(fork: HKT.Fork<Task, T0, T1>): void;
      };
      clone: () => Static<Task, T0, T1>['ES6'];
      is: (target: T.Any) => target is HKT<Task, T.Any, T.Any>;
      hof: Task.HigherOrderFunctions;
    }
    interface Constructor<
      Task extends Task.Kind
    > extends HKT.Static<Task> {
      <T0, T1>(): 
      $.Class<HKT<Task, T0, T1>, [fork: HKT.Fork<Task, T0, T1>]> &
      HKT.Static<Task, T0, T1>;
    }
  }

  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'Task'> {}
  interface Constructor extends HKT.Constructor<'Task'> {}
  
  interface Class extends Constructor {
    Super: 
      <Task extends Task.Kind, T0, T1>() => 
      $.Class<Task.Template.Super<Task, T0, T1>, [fork: HKT.Fork<Task, T0, T1>]>;
  }

  namespace HKT {
    type TResolved<Task extends Task.Kind, TOptional> = 
      TOptional extends HKT<Task, infer TResolved, T.Any> ? TResolved : never;
    type TRejected<Task extends Task.Kind, TOptional> = 
      TOptional extends HKT<Task, T.Any, infer TRejected> ? TRejected : never;
    type Optional<
      Task extends Task.Kind, 
      T0, T1 = unknown
    > = T0 | HKT<Task, T0, T1>;
    namespace Optional {
      type TResolved<Task extends Task.Kind, TOptional> = 
        TOptional extends HKT.Optional<Task, infer TResolved, T.Any> ? TResolved : never;
      type TRejected<Task extends Task.Kind, TOptional> =
        {
          0: never;
          1: HKT.TRejected<Task, TOptional>;
        }[T.Any.Extend<TOptional, HKT<Task, T.Any, T.Any>>];
    }
    interface Resolve<
      Task extends Task.Kind, 
      T0, T1
    > {
      (value: HKT.Optional<Task, T0, T1>): void;
    }
    interface Fork<
      Task extends Task.Kind, 
      T0, T1
    > {
      (resolve: HKT.Resolve<Task, T0, T1>, reject: Task.Reject<T1>): void;
    }
  }
  interface Reject<T1> {
    (reason: T1): void;
  }
  interface ResolveReaction<T0> {
    (value: T0): void;
  }
  interface RejectReation<T1> {
    (reason: T1): void;
  }
  type Optional<T0, T1> = HKT.Optional<'Task', T0, T1>;
}

let TaskMixin = (
  <Task extends Task.Kind, T0, T1>() =>
  new $.Mixin<Task.Template.Mixin<Task, T0, T1>, Task.Template.Super<Task, T0, T1>>(
    new $.Class(function (this) {
      let [fork] = this.ctorArgs();
      this[_.Task] = true;
      this[_.fork] = fork;
      this.resolve = () => {};
      this.reject = () => {};
    }),
    Task => {
      Task.prototype.Task = callMethod(Task, _) as typeof Task['prototype']['Task'];

      let Static = Task.prototype.Task.static;
      Static = Task.prototype.Task.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Task, T.Any, T.Any> => 
        target !== undefined && target !== null && target[_.Task] === true
      );
      
      Task.prototype.new = function <T2, T3>(this: HKT<'Task', T0, T1>, fork: HKT.Fork<Task, T2, T3>) {
        return newTask(this, fork as HKT.Fork<'Task', T2, T3>) as HKT<Task, T2, T3>;
      };
      Task.prototype.newTask = function <T2, T3>(this: HKT<'Task', T0, T1>, fork: HKT.Fork<Task, T2, T3>) {
        return this.new(fork as HKT.Fork<'Task', T2, T3>) as HKT<Task, T2, T3>;
      };

      Task.prototype.fork = function (this: HKT<'Task', T0, T1>, resolve, reject) {
        this.resolve = $.memoizeEffect(value => {
          if (isTask(value)) {
            value.fork(resolve, reject);
          } else {
            resolve(value);
          }
        });
        this.reject = $.memoizeEffect(reject);
        this[_.fork](this.resolve, this.reject);
        return this as HKT<Task, T0, T1>;
      };
      Task.prototype.map = function <T2, T3>(this: HKT<'Task', T0, T1>, morphism: (value: T0) => T2) {
        return 0 ||
        this.newTask<T2, T1 | T3>((resolve, reject) => {
          this.fork(
            value => {
              try {
                resolve(morphism(value))
              } catch (value: unknown) {
                reject(value as T3);
              }
            },
            reject
          );
        }) as
        HKT<Task, T2, T1 | T3>;
      };
      Task.prototype.flatMap = function <T2, T3>(this: HKT<'Task', T0, T1>, morphism: (value: T0) => HKT<Task, T2, T3>) {
        return 0 ||
        this.newTask<T2, T1 | T3>((resolve, reject) => {
          this.fork(
            value => {
              let task = morphism(value) as HKT<'Task', T2, T3>;
              task.fork(resolve, reject)
            },
            reject
          );
        }) as
        HKT<Task, T2, T1 | T3>;
      };
      
      return Task;
    } 
  )
);

let Task = (function (): Task.Class {
  let Task: Task.Class;
  Task = (
    <T0, T1>() => {
      let Task: 
        $.Class<HKT<'Task', T0, T1>, [fork: HKT.Fork<'Task', T0, T1>]> &
        HKT.Static<'Task'> & 
        {hof: Task.HigherOrderFunctions};
      Task = (function () {
        let Task: $.Class<HKT<'Task', T0, T1>, [fork: HKT.Fork<'Task', T0, T1>]>;
        Task = (
          $.applyL(TaskSuper<'Task', T0, T1>())
          ($.applyR(_ => TaskMixin<'Task', T0, T1>()(_)))
          (_ => _)
        );
        return Task;
      })() as typeof Task;
      let cloneTask = () => {
        let NextTask = TaskThunk<T0, T1>();
        let callMethod = NextTask.prototype.Task;
        $.Class.clone(Task, NextTask);
        NextTask.prototype.Task = callMethod;
        return NextTask;
      };

      Task.static = Task.prototype.Task.static;
      Task.static.static = Task.static;

      Task.static.ES6 = Task as typeof Task['ES6'];
      Task.static.clone = cloneTask as typeof Task['clone'];
      Task.static.hof = {};
      $.initializeProperties(Task.static, Task);
      return Task;
    }
  ) as Task.Constructor as Task.Class;
  let TaskThunk = Task;
  Task.Super = (
    <Task extends Task.Kind, T0, T1>():
    $.Class<Task.Template.Super<Task, T0, T1>, [fork: HKT.Fork<Task, T0, T1>]> =>
    $.applyL
    (new $.Class<Task.Template.Super<Task, T0, T1>, [fork: HKT.Fork<Task, T0, T1>]>(
      function (this, fork) {
        this.ctorArgs = () => [fork];
      }
    ))
    ($.applyR(TaskSuper => {
      TaskSuper.prototype.ctorArgs = () => {throw new ReferenceError};
      return TaskSuper;
    }))
    (_ => _)
  );
  let TaskSuper = Task.Super;

  let Static = Task().static;
  $.initializeProperties(Static, Task, 'ES6', 'clone', 'is', 'hof');
  
  return Task;
})();

interface Task<
  TResolved = T.Any,
  TRejected = T.Any
> {}
interface Task<TResolved, TRejected>
extends
Task.Template<'Task', TResolved, TRejected> {}

let newTask = (
  <T0, T1>(thisArg: HKT<'Task', T.Any, T.Any>, fork: HKT.Fork<'Task', T0, T1>): 
  HKT<'Task', T0, T1> => 
  new (thisArg.constructor/* || Task<T0, T1>()*/)(fork)
);
let {
  hof,
  is: isTask
} = Task;

export {Task, TaskMixin}
export default Task;

import HKT = Task.HKT;

declare module 'lib/data-structure/Task/impl' {
  namespace Task  {
    interface KindToHKT<T0, T1> {
      'Task T0 T1': Task<T0, T1>;
      'Task T1 T0': Task<T1, T0>;
      'Task': Task<T0, T1>;
      '_': {a:1};
    }
  }
}