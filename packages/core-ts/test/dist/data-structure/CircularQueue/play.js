"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var queue = new lib_1.DS.CircularQueueES6(4);
queue.enqueue(3);
console.log(queue.dequeue());
for (var i = 0; i ^ 4; i++) {
    queue.enqueue(i);
}
while (queue.size()) {
    console.log(queue.CircularQueue('array').array());
    console.log(queue.dequeue());
}
console.log(queue.CircularQueue('array').array());
for (var i = 0; i ^ 4; i++) {
    queue.enqueue(i + 10);
    console.log(queue.CircularQueue('array').array());
}
console.log(queue.dequeue());
console.log(queue.CircularQueue('array').array());
for (var i = 0; i ^ 10; i++) {
    queue.enqueue(i + 10);
    console.log(queue.CircularQueue('array').array());
}
while (queue.size()) {
    console.log(queue.dequeue());
}
