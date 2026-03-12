import {Schedule} from '@jacob-haskell-curry/ethereum/express/Schedule'
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {T} from '@jacob-haskell-curry/core'

interface Store {
  indexWait: T.Int;
  n: T.Int;
}

function demo_0() {
  let makeSchedule = (n = 10) => new Schedule<Store>({
    identifier: ['Schedule'],
    store: {
      indexWait: 0,
      n,
    },
    onIterate: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, {n}) {
      console.log({
        n,
        type: 'iterate',
        index,
        indexWait,
      });
      if (index == 5) {
        pause();
      } else if (index == n) {
        stop();
      }
      new Promise.ES6<void>(r => setTimeout(r, 1e3)).then(next); 
    },
    onWait: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
      let {n} = store;
      console.log({
        n,
        type: 'wait',
        index,
        indexWait,
        storeIndexWait: store.indexWait,
      });
      store.indexWait++;
      new Promise.ES6<void>(r => setTimeout(r, 3e3))
        .then(() => {
          if (indexWait > 2) {
            store.indexWait = 0;
            resume();
          }
        })
        .then(next);
    },
  });
  
  let schedule_0 = makeSchedule();
  let schedule_1 = makeSchedule(20);
  schedule_0.start();
  schedule_1.start();
  schedule_1.depend(schedule_0);
  [schedule_0, schedule_1]
    .forEach(schedule => {
      new Promise.ES6<void>(schedule.await)
        .then(() => console.log({
          n: schedule.store.n,
          type: 'end',
        }));
    });
}

function demo_1() {
  class TestSchedule extends Schedule<Store> {
    private n: T.Int;
    constructor(n = 10) {
      super({
        identifier: ['TestSchedule'],
        store: {
          indexWait: 0,
          n,
        },
        onIterate: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, {n}) {
          console.log({
            n,
            type: 'iterate',
            index,
            indexWait,
          });
          if (index == 5) {
            pause();
          } else if (index == n) {
            stop();
          }
          new Promise.ES6<void>(r => setTimeout(r, 1e3)).then(next); 
        },
        onWait: function (this, {index, indexWait}, {next, stop, pause, resume, reject}, store) {
          let {n} = store;
          console.log({
            n,
            type: 'wait',
            index,
            indexWait,
            storeIndexWait: store.indexWait,
          });
          store.indexWait++;
          new Promise.ES6<void>(r => setTimeout(r, 3e3))
            .then(() => {
              if (indexWait > 2) {
                store.indexWait = 0;
                resume();
              }
            })
            .then(next);
        },
      });
      this.n = n;
    }
    N() {
      return this.n;
    }
    init(self: TestSchedule) {
      this.n = self.n;
      this.N = self.N;
    }
  }

  let schedule_0 = new TestSchedule();
  let schedule_1 = new TestSchedule(20);
  schedule_0.start();
  schedule_1.start();
  schedule_1.depend(schedule_0);
  [schedule_0, schedule_1]
    .forEach(schedule => {
      new Promise.ES6<void>(schedule.await)
        .then(() => console.log({
          n: schedule.store.n,
          N: schedule.N(),
          type: 'end',
        }));
    });
}

demo_1();