import {Promise} from 'lib/Primitive/ReferencePromise'

let objectEqual = (a: any, b: any): boolean => {
  if (typeof a === 'number' || typeof b === 'number') {
    return a === b;
  }
  if (typeof a === 'object') {
    if (typeof b === 'object') {
      for (let k in a) {
        if (!(k in b)) {
          return false;
        }
        if (!objectEqual(a[k], b[k])) {
          return false
        }
      }
      for (let k in b) {
        if (!(k in a)) {
          return false;
        }
        if (!objectEqual(a[k], b[k])) {
          return false
        }
      }
      return true;
    }
    return false;
  }
  return a === b;
};

let log = (function () {
  let prevTimestamp = Date.now();
  let history: {msg: any, elapsedTime: number}[] = [];
  let log = (msg: any) => {
    let timestamp = Date.now();
    history.push({msg, elapsedTime: timestamp - prevTimestamp});
    console.log(msg);
    prevTimestamp = timestamp;
  };
  return Object.assign(log, {
    history,
    isAlmostEqual: (otherHistory: {msg: any, elapsedTime: number}[]): boolean => {
      if (history.length ^ otherHistory.length) {
        return false;
      }
      return (
        history.reduce((acc, log, i) => {
          let otherLog = otherHistory[i];
          let isEqual = isAlmostEqual(log.elapsedTime, otherLog.elapsedTime);
          console.log([log.elapsedTime, otherLog.elapsedTime, isEqual])
          if (log.msg instanceof Error && otherLog.msg instanceof Error) {
            isEqual &&= log.msg.message === otherLog.msg.message;
            console.log([log.msg.message, otherLog.msg.message, isEqual])
          } else if (typeof log.msg === 'string' || typeof log.msg === 'number') {
            isEqual &&= log.msg === otherLog.msg;
            console.log([log.msg, otherLog.msg, isEqual])
          } else {
            isEqual &&= objectEqual(log.msg, otherLog.msg);
            console.log([log.msg, otherLog.msg, isEqual])
          }
          return acc && isEqual;
        }, true as boolean)
      )
    }
  })
})();

let isAlmostEqual = (ms0: number, ms1: number) => (
  (Math.abs(ms0 - ms1) / 1e3) < 5e-2
);

;(function () {
  Array(...Array(4)).reduce<Promise<void, never>>((acc, _, i) => (
    acc.then(() => log({i})).then(() => new Promise(r => setTimeout(r, 1e3)))
  ), Promise.resolve())
    .then(() => {
      log('msg-0');
      return Promise.reject(new Error('err-0'));
    })
    .catch(reason => {
      log('msg-1');
      log(reason);
      return (
        new Promise<void, never>(r => setTimeout(r, 3e3))
          .then(() => log('msg-2'))
          .then<never, Error>(() => {throw new Error('err-1')})
      );
    })
    .catch(log)
    .then(() => log('msg-3'))
    .catch(() => log('msg-4'))
    .then(() => (
      new Promise<void, never>(r => setTimeout(r, 3e3))
          .then(() => Promise.reject(new Error('err-2')))
    ))
    .catch(log)
    .then(() => {
      console.log(log.history);
      if (!log.isAlmostEqual([
        { msg: { i: 0 }, elapsedTime: 0 },
        { msg: { i: 1 }, elapsedTime: 1e3 },
        { msg: { i: 2 }, elapsedTime: 1e3 },
        { msg: { i: 3 }, elapsedTime: 1e3 },
        { msg: 'msg-0', elapsedTime: 1e3 },
        { msg: 'msg-1', elapsedTime: 0 },
        { msg: new Error('err-0'), elapsedTime: 0 },
        { msg: 'msg-2', elapsedTime: 3e3 },
        { msg: new Error('err-1'), elapsedTime: 0 },
        { msg: 'msg-3', elapsedTime: 3 },
        { msg: new Error('err-2'), elapsedTime: 3e3 },
      ])) {
        throw new Error('not equal')
      }
    })
});

;(function () {
  //let promise = new globalThis.Promise(r => setTimeout(r, 2e3)).then(() => 'test');
  let promise = Promise.await(2e3).then(() => 'test');
  promise.then(console.log).then(() => Promise.await(2e3)).then(() => promise.then(v => console.log({v})));
  promise.then(r => console.log({r})).then(() => promise.then(s => console.log({s})));
});

;(function () {
  /*globalThis.Promise.all([
    Promise.await(3e3).then(() => 1).then(_ => (console.log(_), _)),
    new globalThis.Promise(r => setTimeout(r, 6e3)).then(() => 'testing').then(_ => (console.log(_), _)),
    new globalThis.Promise(r => setTimeout(r, 4e3)).then(() => Promise.reject(new Error('killer'))),
  ])*/
  Promise.all(
    'lol',
    Promise.await(3e3).then(() => 1).then(_ => (console.log(_), _)),
    Promise.await(6e3).then(() => 'testing').then(_ => (console.log(_), _)),
    Promise.await(4e3).then(() => Promise.reject(new Error('killer'))),
  )
    .then(resp => console.log({resp}))
    .then(() => (
      Promise.reject(new Error('york'))
    ))
    .then(() => console.log('1'))
    .catch(reason => {
      console.log('caught reason');
      console.log(reason);
    })
    .then(() => console.log('end'));
});

;(function () {
  /*Promise.all(
    Promise.await(6e3).then(() => 'testing').then(_ => (console.log(_), _)),
    Promise.reject(new Error('killer')),
  ).catch(console.log)*/
  Promise.reject(new Error('killer'));
});

;(function () {
  Promise.race(
    Promise.await(2e3).then(() => 'testing').then(_ => (console.log(_), _)),
    Promise.await(4e3).then(() => Promise.reject(new Error('killer'))),
  )
    .then(e => console.log({e}), console.error)
});

;(function () {
  Promise.any(
    Promise.await(2e3).then(() => 'testing').then(_ => (console.log(_), _)).then(() => Promise.reject(321)),
    Promise.await(4e3).then(() => Promise.reject(new Error('killer'))),
  )
    .then(e => console.log({e}), console.error)
})();