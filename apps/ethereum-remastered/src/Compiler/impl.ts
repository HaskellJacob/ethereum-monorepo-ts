import {T, $} from '@jacob-haskell-curry/core'
import * as childProcess from 'child_process'
import * as path from 'path'

declare namespace Compiler {
  interface Config {
    exeSolc: string;
    blobpaths: string[];
    folderpathRoot: string;
    folderpathAbi: string;
    folderpathBin: string;
    remappings: Compiler.Remapping[];
    optimizeRuns?: number;
  }
  interface Remapping {
    prefix: string;
    target: string;
  }
}
class Compiler {
  constructor() {}
  compile(conf: Compiler.Config):
  T.Promise<{stdout: string; stderr: string}[]> {
    let {
      exeSolc,
      blobpaths,
      folderpathRoot,
      folderpathAbi,
      folderpathBin,
      remappings,
      optimizeRuns = 1,
    } = conf;
    folderpathRoot = path.resolve(process.cwd(), folderpathRoot);
    folderpathAbi = path.resolve(process.cwd(), folderpathAbi);
    folderpathBin = path.resolve(process.cwd(), folderpathBin);
  
    let strRemappings = (
      remappings.reduce((acc, { prefix, target }, i) => {
        let v = `${prefix}="${path.resolve(folderpathRoot, target)}"`;
        return i == 0 ? `${acc}${v}` : `${acc} ${v}`;
      }, '')
    );
  
    return (
      blobpaths.reduce((acc, blobpath) => {
        let commandAbi = (
          [
            `${exeSolc} --allow-paths "${folderpathRoot}"`,
            strRemappings,
            `--abi -o "${folderpathAbi}"`,
            '--overwrite',
            `--optimize --optimize-runs ${optimizeRuns}`,
            `"${path.resolve(folderpathRoot, blobpath)}"`
          ].join(' ')
        );
        let commandBin = (
          [
            `${exeSolc} --allow-paths "${folderpathRoot}"`,
            strRemappings,
            `--bin -o "${folderpathBin}"`,
            '--overwrite',
            `--optimize --optimize-runs ${optimizeRuns}`,
            `"${path.resolve(folderpathRoot, blobpath)}"`
          ].join(' ')
        );
  
        return acc.then(acc => (
          T.Promise.all(...
            [commandAbi, commandBin]
              .map(command => (
                new T.Promise.ES6<{ stdout: string; stderr: string }>((resolve, reject) => {
                  childProcess.exec(command, (err, stdout, stderr) => {
                    if (err) {
                      reject(err);
                    } else {
                      resolve({ stdout, stderr });
                    }
                  })
                })
              ))
          )
            .then(resps => (acc.push(...resps), acc))
        ));
      }, T.Promise.resolve([] as { stdout: string; stderr: string }[]))
    );
  }
}

export {Compiler}
export default Compiler