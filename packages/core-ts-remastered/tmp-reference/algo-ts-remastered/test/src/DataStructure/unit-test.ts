import {Class} from '@packages/core/common/Class'

declare namespace Test {
  interface Fields {
    descriptions: string[];
    indentation: number;
    id: number;
    parent: Test | null;
  }

  interface Methods {
    sayHi: () => void;
  }

  namespace Hooks {

  }
  interface Hooks {
    test: Test;
    assert: (expression: boolean, errorMsg: string) => void;
    log: (msg: string) => void;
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
interface Test extends Test.Fields, Test.Methods {
  (description: string, callback: Test.Callback): void;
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
    let Test = Class.create(function (this: Test, conf: Test.Constructor.Config = {}) {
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
          let nextInstance = new Test(conf);
          nextInstance.descriptions = descriptions;
          nextInstance.indentation = instance.indentation + indentation;
          nextInstance.id = instance.id + 1;
          nextInstance.parent = instance;
          let strIndentation = Array(...Array(instance.indentation)).reduce<string>(acc => `${acc} `, '');
          let log = (msg: string): void => {
            _log(`${strIndentation}${msg}`);
          };
          log(`The test[${instance.id}] "${description}" starts.`);
          log(`[${getIdPath(instance).join('=>')}]`);
          log(`[${descriptions.join('=>')}]`);
          let hooks: Test.Hooks = {
            test: nextInstance,
            assert: (expression, errorMsg) => {
              if (expression) {} else {
                log(`The test[${instance.id}] "${description}" fails.`);
                log(errorMsg);
                throw new Error();
              }
            },
            log,
          };
          callback(hooks);
          log(`The test[${instance.id}] "${description}" succeeds.`);
        }) as Test,
        {
          descriptions: [], 
          indentation: 0,
          id: 0,
          parent: null,
          sayHi: this.sayHi,
        } as Test.Fields & Test.Methods
      );
      return instance;
    });
    Test.prototype.sayHi = function () {
      console.log('hi');
    };
    return Test;
  })()
);
new Test()('aaa', ({test, log}) => {
  log('pass')
  test('bbb', ({test, assert, log}) => {
    log('r');
    assert(true, 'kkk');
    test('ccc', ({test, assert, log}) => {
      log('end');
      assert(true, 'assert');
      log('end1');
      test('ddd', ({log}) => {
        log('final');
      })
    })
  });
  test('eee', () => {})
})

export {Test}