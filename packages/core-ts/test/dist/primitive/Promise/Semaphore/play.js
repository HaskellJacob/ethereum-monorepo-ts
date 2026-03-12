"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var semaphore = new lib_1.Semaphore(1);
semaphore.acquire()
    .then(function (release) { return (console.log(new lib_1.$Fn(semaphore.Semaphore('isLocked')).call(semaphore)),
    lib_1.Promise.resolve(33)
        .then(console.log)
        .then(function () { return lib_1.Promise.await(3e3); })
        .then(release)); })
    .then(function () { return (console.log('b'), console.log(new lib_1.$Fn(semaphore.Semaphore('isLocked')).call(semaphore))); })
    .then(function () { return semaphore.acquire().then(function (release) { return release(); }); })
    .then(function () { return (console.log('d'), console.log(new lib_1.$Fn(semaphore.Semaphore('isLocked')).call(semaphore))); });
semaphore.acquire()
    .then(function (release) { return (lib_1.Promise.resolve(22)
    .then(console.log)
    .then(release)); })
    .then(function () { return (console.log('c'), console.log(new lib_1.$Fn(semaphore.Semaphore('isLocked')).call(semaphore))); });
