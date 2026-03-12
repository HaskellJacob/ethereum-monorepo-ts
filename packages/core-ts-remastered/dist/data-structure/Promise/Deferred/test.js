"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var impl_1 = require("lib/data-structure/Promise/Deferred/impl");
var deferred = new impl_1.Deferred.ES6().newDeferred();
deferred.promise.then(console.log);
setTimeout(function () { return deferred.resolve(33); }, 3e3);
console.log('yo');
