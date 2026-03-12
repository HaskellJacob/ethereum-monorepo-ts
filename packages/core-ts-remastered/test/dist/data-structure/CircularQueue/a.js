"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var CircularQueue = lib_1.DS.CircularQueue.clone();
CircularQueue.capacity = 4;
//CircularQueue.prototype.CircularQueue.static.capacity = 4;
CircularQueue = CircularQueue.clone().clone();
var queue = new CircularQueue();
var values;
var iterate = function () {
    values = [];
    var iter = queue.iterator().begin();
    while (lib_1.$.Iterator.is(iter)) {
        values.push(iter.value);
        iter = iter.next();
    }
    console.log("iter: ".concat(values));
};
console.log("enqueue: ".concat(3));
queue.enqueue(3);
console.log(queue.CircularQueue('_')('array'));
console.log("dequeue: ".concat(queue.dequeue()));
for (var i = 0; i ^ 4; i++) {
    queue.enqueue(i);
}
while (queue.size()) {
    iterate();
    console.log(queue.CircularQueue('_')('array'));
    console.log("dequeue: ".concat(queue.dequeue()));
}
console.log(queue.CircularQueue('_')('array'));
for (var i = 0; i ^ 4; i++) {
    queue.enqueue(i + 10);
    console.log("enqueue: ".concat(i + 10));
    iterate();
    console.log(queue.CircularQueue('_')('array'));
}
console.log("dequeue: ".concat(queue.dequeue()));
iterate();
console.log(queue.CircularQueue('_')('array'));
for (var i = 0; i ^ 10; i++) {
    queue.enqueue(i + 10);
    console.log("enqueue: ".concat(i + 10));
    iterate();
    console.log(queue.CircularQueue('_')('array'));
}
while (queue.size()) {
    console.log("dequeue: ".concat(queue.dequeue()));
    iterate();
    console.log(queue.CircularQueue('_')('array'));
}
