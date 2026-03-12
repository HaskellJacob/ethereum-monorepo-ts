import {T, TG, $} from '@jacob-haskell-curry/core'

interface _ {
  readonly dependants: unique symbol;
  readonly dependees: unique symbol;
}
let _ = {
  dependants: Symbol(),
  dependees: Symbol(),
} as _;

declare namespace Schedule {
  interface Store extends T.Object.Record<T.String, T.Any> {}
  interface Identifier extends T.Any {}
  interface Config<TStore extends Schedule.Store> {
    identifier: Schedule.Identifier;
    store: TStore;
    onStart?: (this: Schedule<TStore>, actions: Schedule.Actions, store: TStore) => void;
    onStop?: (this: Schedule<TStore>) => void;
    onIterate: (this: Schedule<TStore>, indices: Schedule.Indices, actions: Schedule.Actions, store: TStore) => void;
    onWait: (this: Schedule<TStore>, indices: Schedule.Indices, actions: Schedule.Actions, store: TStore) => void;
  }
  interface Indices {
    index: T.Int;
    indexWait: T.Int;
  }
  interface Actions {
    next: () => void;
    stop: () => void;
    resume: () => void;
    pause: () => void;
    reject: (reason: T.Any) => void;
  }
}
interface Schedule<TStore extends Schedule.Store = Schedule.Store> {
  (): void;
  start: () => void;
  stop: () => void;
  resume: () => void;
  pause: () => void;
  identifier: Schedule.Identifier;
  store: TStore;
  errs: T.Any[];
  await: (resolve: () => void, reject: (reason: T.Any) => void) => void;

  [_.dependants]: Schedule[];
  [_.dependees]: Schedule[];
  dependants: () => Schedule[];
  dependees: () => Schedule[];
  depend: (...dependants: Schedule[]) => void;
}
class Schedule<TStore extends Schedule.Store> {
  constructor(conf: Schedule.Config<TStore>) {
    let schedule = makeSchedule<TStore>(conf);
    new $.Function(this.init).call(schedule, this);
    return schedule;
  }
  init(self: Schedule<TStore>) {}
}
let makeSchedule: <TStore extends Schedule.Store>(conf: Schedule.Config<TStore>) => Schedule<TStore>;
makeSchedule = <TStore extends Schedule.Store>(conf: Schedule.Config<TStore>) => {
  let {
    onStart = ({next}) => {next()},
    onStop = () => {},
  } = conf;
  let resolve = () => {};
  let reject = (reason: T.Any) => {};
  let shouldStop = false;
  let shouldPause = false;
  let stop = () => {shouldStop = true};
  stop = () => {
    shouldStop = true;
    schedule[_.dependees].forEach(dependee => {
      dependee.stop();
    });
  };
  let pause = () => {shouldPause = true};
  let resume = () => {shouldPause = false};
  let schedule = (() => {
    let next = () => (
      (function loop(i = 0, j = 0): void {
        let wait = () => loop(i, j + 1);
        let next = () => loop(i + 1);
        if (shouldStop) {
          new $.Function(onStop).call(schedule);
          resolve();
        } else if (shouldPause) {
          new $.Function(conf.onWait).call(schedule, {index: i, indexWait: j}, {next: wait, stop, pause, resume, reject}, schedule.store);
        } else {
          new $.Function(conf.onIterate).call(schedule, {index: i, indexWait: j}, {next, stop, pause, resume, reject}, schedule.store);
        }
      })()
    );
    new $.Function(onStart).call(schedule, {next, stop, pause, resume, reject}, schedule.store);
  }) as Schedule<TStore>;
  let start = () => schedule();
  schedule.identifier = conf.identifier;
  schedule.store = conf.store;
  schedule.errs = [];
  schedule.start = start;
  schedule.stop = stop;
  schedule.pause = pause;
  schedule.resume = resume;
  schedule.await = (resolve_, reject_) => {
    resolve = resolve_;
    reject = reject_;
  };
  schedule[_.dependants] = [];
  schedule[_.dependees] = [];
  schedule.dependants = () => schedule[_.dependants];
  schedule.dependees = () => schedule[_.dependees];
  schedule.depend = (...dependants) => {
    schedule[_.dependants].push(...dependants);
    dependants.forEach(dependant => {
      dependant[_.dependees].push(schedule);
    });
  };
  return schedule;
};

export {Schedule}
export default Schedule