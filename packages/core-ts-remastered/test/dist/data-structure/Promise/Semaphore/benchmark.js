"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var concurrency = 10;
lib_1.DS.Semaphore.concurrency = concurrency;
var semaphore = new lib_1.DS.Semaphore.ES6;
var compute = (function () {
    var j = 0;
    return function (i) { return (semaphore.acquire()
        .then(function (release) { return (console.log({ i: i }),
        (((++j) % concurrency == 0) && console.log('----------------')),
        lib_1.DS.Promise.resolve()
            .then(function () { return lib_1.DS.Promise.await(function (r) { return setTimeout(r, 1e3); }); })
            .then(release)); })); };
})();
var computeAsync = (function () {
    var j = 0;
    return function (i) { return (semaphore.acquire()
        .then(function (release) { return (lib_1.DS.Promise.await(function (r) { return setTimeout(r, randomInt(1, 4) * 1e3); })
        .then(function () { return (console.log({ i: i }),
        (((++j) % concurrency == 0) && console.log('----------------'))); })
        .then(function () { return lib_1.DS.Promise.await(function (r) { return setTimeout(r, 1e3); }); })
        .then(release)); })); };
})();
for (var i = 0; i ^ 20; i++) {
    computeAsync(i);
}
//semaphore.pollUntilIdle(next => setTimeout(next, 1e2))
semaphore.waitUntilIdle()
    .then(function (release) { return (console.log('done'),
    release()); });
semaphore.acquire()
    .then(function (release) {
    console.log('after done');
    release();
});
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
