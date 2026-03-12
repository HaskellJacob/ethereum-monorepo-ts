import {
  T,
  Semaphore,
  Promise,
  $Fn,
} from 'lib'

let semaphore = new Semaphore(1);
semaphore.acquire()
  .then(release => (
    console.log(new $Fn(semaphore.Semaphore('isLocked')).call(semaphore)),
    Promise.resolve(33)
      .then(console.log)
      .then(() => Promise.await(3e3))
      .then(release)
  ))
  .then(() => (console.log('b'), console.log(new $Fn(semaphore.Semaphore('isLocked')).call(semaphore))))
  .then(() => semaphore.acquire().then(release => release()))
  .then(() => (console.log('d'), console.log(new $Fn(semaphore.Semaphore('isLocked')).call(semaphore))))

semaphore.acquire()
  .then(release => (
    Promise.resolve(22)
      .then(console.log)
      .then(release)
  ))
  .then(() => (console.log('c'), console.log(new $Fn(semaphore.Semaphore('isLocked')).call(semaphore))))