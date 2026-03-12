import {
  T, DS, $,
} from 'lib'
import * as fs from 'fs'
import {Buffer} from 'buffer'

let RadixTreeES6 = (function () {
  let RadixTree = DS.RadixTree.ES6.clone().clone();
  RadixTree = DS.NAryTree.hof.reflect()(RadixTree);
  RadixTree.prototype.new = value => new RadixTreeES6($.placeholder(value));
  return RadixTree;
})();

let RadixTree = RadixTreeES6;
type RadixTree = typeof RadixTree;

let memoryUsage = () => {
  let _usage = process.memoryUsage();
  let usage = {
    heapTotal: (_usage.heapTotal >>> 20),
    heapUsed: (_usage.heapUsed >>> 20),
  };
  return usage;
};

let read: (blobpath: T.String, delimiter: T.String, callback: (chunk: T.String, next: () => void, resolve: () => void, index: number) => void, step?: number) => Promise<void>;
read = (
  (blobpath, delimiter, callback, step = 5) => 
  new Promise((resolve, reject) => {
    let fd = fs.openSync(blobpath, 'r');
    let buf = new Uint8Array(step);
    let offset = 0;
    let sizeDelimiter = Buffer.from(delimiter, 'utf8').length;
    ;(function read(i = 0, position = 0, accChunk = '') {
      try {
        let sizeRead = fs.readSync(fd, buf, offset, step, position);
        if (sizeRead == 0) {
          Promise.resolve().then(() => callback(accChunk, resolve, resolve, i)).catch(reject);
        } else {
          let chunk = Buffer.from(buf.subarray(0, sizeRead)).toString('utf8');
          let iDelimiter = chunk.indexOf(delimiter);
          let nextPosition = position;
          let next = () => read(i + 1, nextPosition);
          if (iDelimiter < 0) {
            nextPosition += step;
          } else {
            nextPosition += iDelimiter + sizeDelimiter;
            chunk = chunk.slice(0, iDelimiter);
          }
          accChunk += chunk;
          if (iDelimiter < 0)
            read(i, nextPosition, accChunk);
          else
            Promise.resolve().then(() => callback(accChunk, next, resolve, i)).catch(reject);
        }
      } catch (err) {
        reject(err);
      }
    })();
  }) 
);

function test0() {
  let buf = new Uint8Array(10);
  let fd = fs.openSync('a.txt', 'r');
  let size = fs.readSync(fd, buf, 0, 10, 0);
  console.log({size, c: Buffer.from(buf.subarray(0, size)).toString('utf8')})
}

let writeFile = (function () {
  let i = 0;
  let accData = '';
  return 0 ||
  ((blobpath: T.String, data: T.String, flush: T.Bool = false) => {
    accData += data;
    if (flush || ((++i) == 1e2)) {
      fs.appendFileSync(blobpath, accData);
      i = 0;
      accData = '';
    }
  })
})();

let fn = (function (fns) {
  type TFunctions = typeof fns;
  type TTag = keyof TFunctions;
  return 0 ||
  ((tag: TTag) => fns[tag]());
})({
  readFile: () => {
    read('words_alpha.txt', '\n', (chunk, next) => {
      console.log({chunk: chunk.trim()});
      //new Promise(r => setTimeout(r, 1e1)).then(next);
      next();
    }, 1e2)
      .then(() => console.log('done'));
  },
  draw: () => {
    let blobpathOut = 'result.txt';
    let root = new RadixTree('', null);
    read('words_alpha.txt', '\n', (chunk, next, resolve, index) => {
      let key = chunk.trim();
      console.log({
        index,
        usage: memoryUsage(),
      });
      root.insert(key);
      if (index < 1e5)
        next();
      else
        resolve();
    }, 1e2)
      .then(() => console.log('done'))
      .then(() => (
        new Promise<void>((resolve, reject) => {
          root.drawThunk({depth: 20}, (accString, shouldSkipLine) => {
            //process.stdout.write(accString);
            writeFile(blobpathOut, accString);
            if (shouldSkipLine) {
              writeFile(blobpathOut, '\n');
              //process.stdout.write('\n');
            }
          }).end({
            resolve,
            reject,
            onNext: (next, reject) => {
              new Promise(r => setTimeout(r, 1))
                .then(next, reject);
            },
            onResolve: (resolve, reject, value) => {
              resolve();
            }
          })
        })
      ))
      .then(() => writeFile(blobpathOut, '', true))
      //.then(() => console.log({size: root.size()}))
      .then(() => new Promise(r => setTimeout(r, 20e3)))
      .then(() => console.log(root.toString()))
  },
});

fn('draw');