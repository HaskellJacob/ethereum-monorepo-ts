import * as T from 'lib/Type'
import {Class, Class as ClassConstructor} from 'lib/Common/Class'
import * as U from 'lib/Util'
import * as P from 'lib/Primitive'

interface TaskSymbols {
  readonly Task: unique symbol;
  readonly TResolved: unique symbol;
  readonly TRejected: unique symbol;
  readonly fork: unique symbol;
}
const TaskSymbols = {
  Task: Symbol('Task<TResolved,TRejected>'),
  TResolved: Symbol('TResolved'),
  TRejected: Symbol('TRejected'),
  fork: Symbol('fork'),
} as TaskSymbols;

declare namespace Task {
  interface Class<TResolved = T.Any, TRejected = T.Any> {
    [TaskSymbols.Task]: true;
    [TaskSymbols.TResolved]: TResolved;
    [TaskSymbols.TRejected]: TRejected;
  }
  namespace Class {
    type Able<TResolved = T.Any, TRejected = T.Any> = Task.Class<TResolved, TRejected> | TResolved;
  }

  interface Template<TResolved, TRejected, TTask extends Task.Class<TResolved, TRejected>> extends Task.Class<TResolved, TRejected> {
    fork: (
      (this: TTask,
      resolve: (value: TResolved) => void, 
      reject: (value: TRejected) => void) => 
      TTask
    );
    map: (
      <T0Resolved, T0Rejected = never>
      (this: TTask,
      morphism: (value: TResolved) => T0Resolved) => 
      Task.Class<T0Resolved, TRejected | T0Rejected>
    );
  }

  type TResolved<TTask> = TTask extends Task<infer TResolved, T.Any> ? TResolved : never;
  type TRejected<TTask> = TTask extends Task<T.Any, infer TRejected> ? TRejected : never;

  interface Constructor {
    <TResolved = T.Any, TRejected = T.Any>(): ClassConstructor<Task<TResolved, TRejected>, [
      fork: Task<TResolved, TRejected>[TaskSymbols['fork']]
    ]>;
  }

  interface Static {
    isCanonical: (target: any) => target is Task;
  }

  type Able<TResolved = T.Any, TRejected = T.Any> = Task<TResolved, TRejected> | TResolved;
}
interface Task<TResolved = T.Any, TRejected = T.Any> extends Task.Template<TResolved, TRejected, Task<TResolved, TRejected>> {
  [TaskSymbols.fork]: (
    (resolve: (value: Task.Able<TResolved, TRejected>) => void, 
    reject: (value: TRejected) => void) => 
    void
  );
  resolve: (value: Task.Able<TResolved, TRejected>) => void;
  reject: (value: TRejected) => void;
  fork: (
    (this: Task<TResolved, TRejected>,
    resolve: (value: TResolved) => void, 
    reject: (value: TRejected) => void) => 
    Task<TResolved, TRejected>
  );
  map: (
    <T0Resolved, T0Rejected = never>
    (this: Task<TResolved, TRejected>,
    morphism: (value: TResolved) => T0Resolved) => 
    Task<T0Resolved, TRejected | T0Rejected>
  );
  flatMap: (
    <T0Resolved, T0Rejected>
    (this: Task<TResolved, TRejected>,
    morphism: (value: TResolved) => Task<T0Resolved, T0Rejected>) => 
    Task<T0Resolved, TRejected | T0Rejected>
  );
}
let Task = (function (): Task.Constructor & Task.Static {
  let Task: Task.Constructor = <TResolved = T.Any, TRejected = T.Any>() => (function () {
    let Task = new Class<Task<TResolved, TRejected>, [fork: Task<TResolved, TRejected>[TaskSymbols['fork']]]>(
      function (this, fork) {
        this[TaskSymbols.Task] = true;
        this[TaskSymbols.TResolved] = U.placeholder();
        this[TaskSymbols.TRejected] = U.placeholder();
        this[TaskSymbols.fork] = fork;
        this.resolve = () => {};
        this.reject = () => {};
      }
    );
    Task.prototype.fork = function (this, resolve, reject) {
      this.resolve = U.memoizeEffect(value => {
        if (TaskAlias.isCanonical(value)) {
          value.fork(resolve, reject);
        } else {
          resolve(value);
        }
      });
      this.reject = U.memoizeEffect(reject);
      this[TaskSymbols.fork](this.resolve, this.reject);
      return this;
    };
    Task.prototype.map = function (this, morphism) {
      type T0Resolved = T.Function.Ret<typeof morphism>;
      return new (TaskAlias<T0Resolved, TRejected>())((resolve, reject) => {
        this.fork(
          value => {
            try {
              resolve(morphism(value))
            } catch (value) {
              reject(value);
            }
          },
          reject
        );
      });
    };
    Task.prototype.flatMap = function (this, morphism) {
      type T0Task = T.Function.Ret<typeof morphism>;
      type T0Resolved = Task.TResolved<T0Task>;
      type T0Rejected = Task.TRejected<T0Task>;
      return new (TaskAlias<T0Resolved, TRejected | T0Rejected>())((resolve, reject) => {
        this.fork(
          value => {morphism(value).fork(resolve, reject)},
          reject
        );
      });
    };
    return Task;
  })();
  let isCanonical: Task.Static['isCanonical'];
  isCanonical = (target): target is Task => (
    target !== undefined && target !== null && !!target[TaskSymbols.Task]
  )
  return P.Object.assign(Task, {
    isCanonical,
  });
})();
let TaskAlias = Task;

export {Task, TaskSymbols}