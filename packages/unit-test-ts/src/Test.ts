import {
  $Class,
  $placeholder,
} from '../../core-ts/dist'

declare namespace Test {
  interface Fields {
    descriptions: string[];
    indentation: number;
    id: number;
    parent: Test | null;
    sentinel: Test;
  }

  interface Methods {
    isRoot: (this: Test) => boolean;
  }

  namespace Hooks {

  }
  interface Hooks {
    test: Test;
    assert: (expression: boolean, errorMsg: string) => void;
    log: (msg: string) => void;
    guard: <TArgs extends any[]>(callback: (...args: TArgs) => any, ...args: TArgs) => void;
  }

  interface Callback {
    (hooks: Hooks): void;
  }

  namespace Constructor {
    interface Config {
      indentation?: number;
      log?: (msg: string) => void;
    }
  }
}
let Test = (
  (function () {
    let getIdPath = (test: Test): number[] => {
      let pointer: Test | null = test;
      let idPath: number[] = [];
      while (pointer) {
        idPath.push(pointer.id);
        pointer = pointer.parent;
      }
      return idPath.reverse();
    };
    let Test = new $Class(function (this: Test, conf: Test.Constructor.Config = {}, sentinel?: Test) {
      let {
        indentation = 2,
        log: _log = console.log,
      } = conf;
      let instance: typeof this;
      instance = Object.assign(
        ((description, callback) => {
          let descriptions: string[];
          if (instance.descriptions) {
            descriptions = [...instance.descriptions, description];
          } else {
            descriptions = [description];
          }
          let nextInstance = new Test(conf, instance.sentinel);
          nextInstance.descriptions = descriptions;
          nextInstance.indentation = instance.indentation + indentation;
          //nextInstance.id = instance.id + 1;
          if (!instance.isRoot()) {
            nextInstance.parent = instance;
          }
          let log = (msg: string): void => {
            let strIndentation = Array(...Array(instance.indentation)).reduce<string>(acc => `${acc} `, '');
            _log(`${strIndentation}${msg}`);
          };
          let logNext = (msg: string): void => {
            let strIndentation = Array(...Array(nextInstance.indentation)).reduce<string>(acc => `${acc} `, '');
            _log(`${strIndentation}${msg}`);
          };
          log(`BEGIN test[${nextInstance.id}] "${description}"`);
          logNext(`[${getIdPath(nextInstance).join('=>')}]`);
          logNext(`[${descriptions.join('=>')}]`);
          let hooks: Test.Hooks = {
            test: nextInstance,
            assert: (expression, errorMsg) => {
              if (expression) {
              } else {
                logNext(`ERROR test[${nextInstance.id}] "${description}"`);
                logNext(errorMsg);
                throw new Error();
              }
            },
            log: logNext,
            guard: (callback, ...args) => {
              try {
                callback(...args);
              } catch (err) {
                let error = err instanceof Error ? err : new Error('An unexpected error occurs.');
                logNext(`ERROR test[${nextInstance.id}] "${description}"`);
                logNext(error.message);
                throw new Error();
              }
            },
          };
          callback(hooks);
          log(`END test[${nextInstance.id}] "${description}"`);
        }) as Test,
        {
          descriptions: [], 
          indentation: 0,
          id: 0,
          parent: null,
          sentinel: $placeholder(),
          isRoot: this.isRoot,
        } as Test.Fields & Test.Methods
      );
      instance.sentinel = sentinel || instance;
      instance.id = instance.sentinel.id++;
      return instance;
    });
    Test.prototype.isRoot = function (this) {
      return this.sentinel === this;
    };
    return Test;
  })()
);
interface Test extends Test.Fields, Test.Methods {
  (description: string, callback: Test.Callback): void;
}

export {Test}