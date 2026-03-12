import {Thunk} from 'lib/Thunk/impl'
import * as T from 'lib/type'

let SumThunk: Thunk.Generator<[n: T.Int], [i: T.Int][0], T.Int>;
SumThunk = Thunk.Generator(SumThunk => (n, i = 0, acc = 0, cont = _ => _, brk = false) => (
  (brk) ?
  new Thunk.ES6(() => cont(acc)) :
  (n < i) ?
  new Thunk.ES6(() => SumThunk(n, i, acc, cont, true)) :
  (
    console.log({i, acc: acc + i}),
    new Thunk.ES6(() => SumThunk(n, i + 1, acc + i, cont))
  )
));

new Promise<T.Int>((resolve, reject) => {
  SumThunk(100).end({
    resolve,
    reject,
    onNext: (next, reject) => {
      console.log('-------------');
      new Promise(r => setTimeout(r, 1e2))
        .then(next, reject);
    },
    onResolve :(resolve, reject, value) => {
      console.log({value});
      resolve();
    }
  })
})
  .then(thunk => console.log({thunk}))
  .catch(console.error);