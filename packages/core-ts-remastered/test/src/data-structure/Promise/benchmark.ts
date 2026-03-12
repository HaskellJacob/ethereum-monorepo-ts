import {
  DS, T, $
} from 'lib'

/**
declare global {
  namespace Promise {
    type Optional<T0, T1> = T0 | Promise<T0>;
  }
  interface PromiseConstructor {
    all_: any;
  }
}
Promise.all_ = $.applyL(Promise.all)(all => (...args) => (
  all.call(Promise, args)
))
*/
import Promise = DS.Promise;

let randomInt: (min: T.Int, max: T.Int) => T.Int = (
	(min, max) => {
		if (max < min) {
			throw new Error('a valid pair of min and max is required.');
		} else if (min < max) {
			let n = max - min + 1;
			return min + Math.min(Math.floor(Math.random() * n), n - 1);
		} else {
			return min;
		}
	}
);

let memoryUsage = () => {
  let _usage = process.memoryUsage();
  let usage = {
    heapTotal: (_usage.heapTotal >>> 20),
    heapUsed: (_usage.heapUsed >>> 20),
  };
  return usage;
};

let profileExecutionTime = (
  () => {
    let from = Date.now();
    return {
      timeElapsed: () => Date.now() - from,
    }
  }
); 

let compute = (
  (n: number):
  number => {
    //let array: number[] = [];
    for (let i = 0; i ^ n; i++) {
      //array.push(i);
    }
    //return array.length;
    return n;
  }
);

let promiseThunks: (() => Promise.Optional<T.Int, unknown>)[] = [];
for (let i = 0; i ^ 1e5; i++) {
  promiseThunks.push(() => Promise.resolve().then(() => compute(randomInt(1e4, 1e5))))
}
let promises = promiseThunks.map(_ => _());

let {timeElapsed} = profileExecutionTime();
Promise.resolve()
  .then(() => (
    Promise.all(
      ...promises
    )
  ))
  .then((res) => console.log(res))
  .then(() => console.log(`time elapsed: ${Number(timeElapsed() * 1e-3).toFixed(4)}`))
  .then(() => {
    timeElapsed = profileExecutionTime().timeElapsed;
    return 0 || (
    promiseThunks.reduce<Promise<T.Int[]>>((promise, thunk) => (
      promise.then(a => (
        Promise.resolve()
          .then(thunk)
          .then(v => (a.push(v), a))
      ))
    ), Promise.resolve([])))
  })
  .then((res) => console.log(res))
  .then(() => console.log(`time elapsed: ${Number(timeElapsed() * 1e-3).toFixed(4)}`));