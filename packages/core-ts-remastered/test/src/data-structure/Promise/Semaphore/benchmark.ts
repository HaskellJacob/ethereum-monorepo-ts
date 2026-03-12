import {
  T, $, DS
} from 'lib'

let concurrency = 10;
DS.Semaphore.concurrency = concurrency;
let semaphore = new DS.Semaphore.ES6;

let compute = (function () {
  let j = 0;
  return (i: T.Int) => (
    semaphore.acquire()
      .then(release => (
        console.log({i}),
        (((++j) % concurrency == 0) && console.log('----------------')),
        DS.Promise.resolve()
          .then(() => DS.Promise.await(r => setTimeout(r, 1e3)))
          .then(release)
      ))
  );
})();

let computeAsync = (function () {
  let j = 0;
  return (i: T.Int) => (
    semaphore.acquire()
      .then(release => (
        DS.Promise.await(r => setTimeout(r, randomInt(1, 4) * 1e3))
          .then(() => (
            console.log({i}),
            (((++j) % concurrency == 0) && console.log('----------------'))
          ))
          .then(() => DS.Promise.await(r => setTimeout(r, 1e3)))
          .then(release)
      ))
  );
})();

for (let i = 0; i ^ 20; i++) {
  computeAsync(i);
}

//semaphore.pollUntilIdle(next => setTimeout(next, 1e2))
semaphore.waitUntilIdle()
  .then(release => (
    console.log('done'),
    release()
  ));

semaphore.acquire()
    .then(release => {
      console.log('after done')
      release();
    })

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