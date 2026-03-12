import {
  T, $, DS
} from 'lib'

let semaphore = new DS.Semaphore.ES6(1);
semaphore.acquire()
  .then(release => (
    console.log(semaphore.Semaphore('_')('isLocked')()),
    DS.Promise.resolve(33)
      .then(console.log)
      .then(() => DS.Promise.await(r => setTimeout(r, 3e3)))
      .then(release)
  ))
  .then(() => (console.log('b'), console.log(semaphore.Semaphore('_')('isLocked')())))

semaphore.acquire()
  .then(release => (
    DS.Promise.resolve(22)
      .then(console.log)
      .then(release)
  ))
  .then(() => (console.log('c'), console.log(semaphore.Semaphore('_')('isLocked')())))
