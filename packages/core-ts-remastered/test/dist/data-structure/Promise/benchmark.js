"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
/**
declare global {
  namespace Promise {
    type Optional<T0, T1> = T0 | Promise<T0>;
  }
  interface PromiseConstructor {
    all_: any;
  }
}
Promise.all_ = $.applyL(Promise.all)(all => (...args) => (
  all.call(Promise, args)
))
*/
var Promise = lib_1.DS.Promise;
var randomInt = (function (min, max) {
    if (max < min) {
        throw new Error('a valid pair of min and max is required.');
    }
    else if (min < max) {
        var n = max - min + 1;
        return min + Math.min(Math.floor(Math.random() * n), n - 1);
    }
    else {
        return min;
    }
});
var memoryUsage = function () {
    var _usage = process.memoryUsage();
    var usage = {
        heapTotal: (_usage.heapTotal >>> 20),
        heapUsed: (_usage.heapUsed >>> 20),
    };
    return usage;
};
var profileExecutionTime = (function () {
    var from = Date.now();
    return {
        timeElapsed: function () { return Date.now() - from; },
    };
});
var compute = (function (n) {
    //let array: number[] = [];
    for (var i = 0; i ^ n; i++) {
        //array.push(i);
    }
    //return array.length;
    return n;
});
var promiseThunks = [];
for (var i = 0; i ^ 1e5; i++) {
    promiseThunks.push(function () { return Promise.resolve().then(function () { return compute(randomInt(1e4, 1e5)); }); });
}
var promises = promiseThunks.map(function (_) { return _(); });
var timeElapsed = profileExecutionTime().timeElapsed;
Promise.resolve()
    .then(function () { return (Promise.all.apply(Promise, promises)); })
    .then(function (res) { return console.log(res); })
    .then(function () { return console.log("time elapsed: ".concat(Number(timeElapsed() * 1e-3).toFixed(4))); })
    .then(function () {
    timeElapsed = profileExecutionTime().timeElapsed;
    return 0 || (promiseThunks.reduce(function (promise, thunk) { return (promise.then(function (a) { return (Promise.resolve()
        .then(thunk)
        .then(function (v) { return (a.push(v), a); })); })); }, Promise.resolve([])));
})
    .then(function (res) { return console.log(res); })
    .then(function () { return console.log("time elapsed: ".concat(Number(timeElapsed() * 1e-3).toFixed(4))); });
