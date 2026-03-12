import {T, $} from '@jacob-haskell-curry/core'

declare namespace ActionDispatcher {
  interface Config {
    delay: T.Int;
  }
}
class ActionDispatcher {
  protected actionQueue: (() => T.Promise<void>)[];
  protected didStart: T.Bool;
  protected shouldStop: T.Bool;
  protected delay: T.Int;
  protected deferredStart: T.Deferred<void>;
  constructor(conf: ActionDispatcher.Config) {
    this.actionQueue = [];
    this.didStart = false;
    this.shouldStop = false;
    this.delay = conf.delay;
    this.deferredStart = new T.Deferred.ES6<void>();
    this.deferredStart.resolve();
  }
  start(reject: (reason?: T.Any) => void = console.error): [stop: () => T.Promise<void>][0] {
    if (this.didStart)
      return () => T.Promise.resolve();
    this.didStart = true;
    let deferredStop = new T.Deferred.ES6<void>();
    this.deferredStart.promise.then(() => {
      this.deferredStart = new T.Deferred.ES6<void>();
      ;(function loop0(self): void {
        if (self.shouldStop) {
          self.shouldStop = false;
          self.didStart = false;
          self.onStop(() => {
            self.deferredStart.resolve();
            deferredStop.resolve();
          });
        } else {
          let action = self.actionQueue.shift();
          if (typeof action === 'undefined') {
            T.Promise.await(r => setTimeout(r, self.delay))
              .then(() => loop0(self));
          } else {
            action()
              .catch(reject)
              .then(() => T.Promise.await(r => setTimeout(r, self.delay)))
              .then(() => loop0(self))
              .catch(() => {self.shouldStop = true});
          }
        }
      })(this);
    });
    return () => {
      this.shouldStop = true;
      return deferredStop.promise;
    };
  }
  onStop(resolve: () => void) {
    resolve();
  }
  pushAction(action: () => T.Promise<void>): T.Promise<void> {
    let deferred = new T.Deferred.ES6<void>();
    action = $.applyL(action)(action => (
      () => action().then(deferred.resolve, deferred.reject)
    ));
    this.actionQueue.push(action);
    return deferred.promise;
  }
  clearActions(): void {
    this.actionQueue = [];
  }
}

export {ActionDispatcher}

function test() {
  let txDispatcher = new ActionDispatcher({delay: 1e3});
  txDispatcher.onStop = function (this: ActionDispatcher, resolve) {
    console.log('stop');
    setTimeout(resolve, 5e3);
  }
  let stopDispatcher = txDispatcher.start();
  ;(function loop0(i = 0) {
    txDispatcher.pushAction(() => (
      T.Promise.await(r => setTimeout(r, 1e3))
        .then(() => console.log(`loop ${i}`))
    ))
      .then(() => console.log(`done ${i}`));
    new Promise(r => setTimeout(r, 1e3)).then(() => loop0(i + 1));
  })();
  txDispatcher.start();
  setTimeout(() => {
    stopDispatcher().then(() => {
      txDispatcher.start();
    });
  }, 20e3);
}