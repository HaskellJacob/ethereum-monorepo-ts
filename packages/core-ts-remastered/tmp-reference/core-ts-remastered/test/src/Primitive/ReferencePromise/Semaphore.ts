import * as T from 'lib/Type'
import * as P from 'lib/Primitive'

let semaphore = new P.ReferencePromise.Semaphore(1);
semaphore.acquire()
  .then(release => (
    console.log(semaphore.private('isLocked').apply(semaphore)),
    P.ReferencePromise.resolve(33)
      .then(console.log)
      .then(() => P.ReferencePromise.await(3e3))
      .then(release)
  ))
  .then(() => (console.log('b'), console.log(semaphore.private('isLocked').apply(semaphore))))

semaphore.acquire()
  .then(release => (
    P.ReferencePromise.resolve(22)
      .then(console.log)
      .then(release)
  ))
  .then(() => (console.log('c'), console.log(semaphore.private('isLocked').apply(semaphore))))
