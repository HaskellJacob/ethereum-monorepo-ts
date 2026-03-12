import {Promise} from 'lib/data-structure/Promise/impl'
import {Deferred} from 'lib/data-structure/Promise/Deferred/impl'
import * as $ from 'lib/$'
import * as T from 'lib/type'

interface Schedule extends Deferred<void> {
  run: () => void;
}
class Schedule extends (Deferred.ES6)<void> {
  constructor(runSchedule: RunSchedule) {
    super();
    this.run = () => runSchedule(this.resolve);
  }
  static defaultRunSchedule: RunSchedule = (
    resolve => {
      setTimeout(() => {
        resolve();
      }, 1e2);
    }
  );
  static concurrentRunSchedule: (
    (concurrency: number, period?: number, onUnthrottle?: () => void) =>
    RunSchedule
  ) = (concurrency, period = 1e3, onUnthrottle = () => {}) => {
    let count = concurrency;
    return resolve => {
      if (count > 0) {
        count--;
        resolve();
      } else {
        count = concurrency - 1;
        setTimeout(() => {
          resolve();
          onUnthrottle();
        }, period);
      }
    }
  }
}
interface RunSchedule {
  (resolve: Promise.Resolve<void, T.Any>): void;
}

class Scheduler {
  schedules: Schedule[];
  constructor() {
    this.schedules = [];
  }
  private pushSchedule(runSchedule: RunSchedule = Schedule.defaultRunSchedule): void {
    let {schedules} = this;
    let schedule = new Schedule(runSchedule);
    if (schedules.length == 0) {
      schedules.push(schedule);
      schedule = new Schedule(runSchedule);
    }
    let lastSchedule = schedules[schedules.length - 1];
    schedule.run = (run => (
      () => {
        lastSchedule.promise.then(run);
      }
    ))(schedule.run);
    schedules.push(schedule);
  }
  private shiftSchedule(): Schedule {
    let {schedules} = this;
    if (schedules.length > 0) {
      let schedule = schedules.shift()!;
      schedule.run();
      return schedule;
    }
    throw new Error;
  }
  schedule(runSchedule: RunSchedule): 
  <T>(f: () => Promise<T>) => () => Promise<T> {
    return f => () => {
      this.pushSchedule(runSchedule);
      let schedule = this.shiftSchedule();
      let cap = new Deferred.ES6<void>();
      let schedulePromise = schedule.promise;
      schedule.promise = schedule.promise.then(() => cap.promise);
      return 0 ||
      schedulePromise.then(f).then(_ => (cap.resolve(), _), _ => {cap.reject(_); throw _});
    };
  }
}

let runSchedule0 = Schedule.concurrentRunSchedule(2, 3e3, () => console.log('~~~~~'));

let f = () => (
	new Promise.ES6(r => setTimeout(r, 1e3))
		.then(() => {
			console.log('yo');
		})
);

function f0() {
  let schedules: Schedule[] = [];
  let pushSchedule: (runSchedule?: RunSchedule) => void;
  pushSchedule = (runSchedule = Schedule.defaultRunSchedule) => {
    let schedule = new Schedule(runSchedule);
    if (schedules.length == 0) {
      schedules.push(schedule);
      schedule = new Schedule(runSchedule);
    }
    let lastSchedule = schedules[schedules.length - 1];
    schedule.run = (run => (
      () => {
        lastSchedule.promise.then(run);
      }
    ))(schedule.run);
    schedules.push(schedule);
  };
  let shiftSchedule: () => Schedule;
  shiftSchedule = () => {
    if (schedules.length > 0) {
      let schedule = schedules.shift()!;
      schedule.run();
      return schedule;
    }
    throw new Error;
  };
  
  let applySchedule: (runSchedule: RunSchedule) => <T>(f: () => Promise<T>) => () => Promise<T>;
  applySchedule = (runSchedule) => f => (
    () => {
      pushSchedule(runSchedule);
      let schedule = shiftSchedule();
      let cap = new Deferred.ES6<void>();
      let schedulePromise = schedule.promise;
      schedule.promise = schedule.promise.then(() => cap.promise);
      return 0 ||
      schedulePromise.then(f).then(_ => (cap.resolve(), _), _ => {cap.reject(_); throw _});
    }
  );

  f = applySchedule(runSchedule0)(f);

  for (let i = 0; i < 20; i++) {
    f();
  }
}

function f1() {
  let scheduler = new Scheduler;
  f = scheduler.schedule(runSchedule0)(f);
  for (let i = 0; i < 20; i++) {
    f();
  }
}

f1();