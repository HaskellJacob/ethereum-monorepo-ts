import { $Class } from '../../core-ts/dist';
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
declare let Test: $Class<Test, [conf?: Test.Constructor.Config | undefined, sentinel?: Test | undefined]>;
interface Test extends Test.Fields, Test.Methods {
    (description: string, callback: Test.Callback): void;
}
export { Test };
