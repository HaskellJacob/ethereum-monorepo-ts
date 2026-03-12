import {Iterator} from 'lib/Iterator/proto'
import * as T from 'lib/type'

let SumIterator: Iterator.Generator<[n: T.Int], [i: T.Int][0], T.Int>;
SumIterator = Iterator.Generator(SumIterator => (n, i = 0, acc = 0, cont = _ => _, brk = false) => (
  (brk) ?
  new Iterator(() => cont(acc), acc).skip() :
  (n < i) ?
  new Iterator(() => SumIterator(n, i, acc, cont, true), acc).skip() :
  new Iterator(() => SumIterator(n, i + 1, acc + i, cont), acc + i)
));

new Promise<T.Int>((resolve, reject) => {
  SumIterator(10).end({
    resolve,
    reject,
    onNext: (next, reject, value) => {
      console.log('-------------');
      console.log({value});
      new Promise(r => setTimeout(r, 1e2))
        .then(next, reject);
    },
    onResolve: (resolve, reject, value) => {
      console.log({resolved: value});
      resolve();
    }
  })
})
  .then(thunk => console.log({thunk}))
  .catch(console.error);