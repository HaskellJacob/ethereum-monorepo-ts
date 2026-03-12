interface Resolve<T> {
  (value: T | PromiseLike<T>): void;
}

interface Cap<T> {
  resolve: Resolve<T>;
  reject: (reason?: any) => void;
  promise: Promise<T>;
}
class Cap<T> {
  constructor() {
    this.promise = new Promise((r0, r1) => {
      this.resolve = r0;
      this.reject = r1;
    })
  }
}

interface Schedule extends Cap<void> {
  run: () => void;
}
class Schedule extends Cap<void> {
  constructor(runSchedule: RunSchedule) {
    super();
    this.run = () => runSchedule(this.resolve);
  }
}

interface RunSchedule {
  (resolve: Resolve<void>): void;
}

let defaultRunSchedule: RunSchedule;
defaultRunSchedule = resolve => {
  setTimeout(() => {
		resolve();
	}, 1e2);
};

let schedules: Schedule[] = [];
let pushSchedule: (runSchedule?: RunSchedule) => void;
pushSchedule = (runSchedule = defaultRunSchedule) => {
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
		let cap = new Cap<void>();
		let schedulePromise = schedule.promise;
		schedule.promise = schedule.promise.then(() => cap.promise);
		return 0 ||
		schedulePromise.then(f).then(_ => (cap.resolve(), _), _ => {cap.reject(_); throw _});
	}
);

let concurrentRunSchedule: 
  (concurrency: number, period?: number, onUnthrottle?: () => void) =>
  RunSchedule;
concurrentRunSchedule = (concurrency, period = 1e3, onUnthrottle = () => {}) => {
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
};

let runSchedule0 = concurrentRunSchedule(2, 3e3, () => console.log('~~~~~'));

let f = () => (
	new Promise(r => setTimeout(r, 1e3))
		.then(() => {
			console.log('yo');
		})
);
f = applySchedule(runSchedule0)(f);

for (let i = 0; i < 20; i++) {
	f();
}