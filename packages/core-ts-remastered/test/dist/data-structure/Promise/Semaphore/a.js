"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var semaphore = new lib_1.DS.Semaphore.ES6(1);
semaphore.acquire()
    .then(function (release) { return (console.log(semaphore.Semaphore('_')('isLocked')()),
    lib_1.DS.Promise.resolve(33)
        .then(console.log)
        .then(function () { return lib_1.DS.Promise.await(function (r) { return setTimeout(r, 3e3); }); })
        .then(release)); })
    .then(function () { return (console.log('b'), console.log(semaphore.Semaphore('_')('isLocked')())); });
semaphore.acquire()
    .then(function (release) { return (lib_1.DS.Promise.resolve(22)
    .then(console.log)
    .then(release)); })
    .then(function () { return (console.log('c'), console.log(semaphore.Semaphore('_')('isLocked')())); });
