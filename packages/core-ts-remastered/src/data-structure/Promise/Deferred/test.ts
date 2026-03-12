import {Deferred} from 'lib/data-structure/Promise/Deferred/impl'

let deferred = new Deferred.ES6<number>().newDeferred();
deferred.promise.then(console.log);
setTimeout(() => deferred.resolve(33), 3e3);
console.log('yo');