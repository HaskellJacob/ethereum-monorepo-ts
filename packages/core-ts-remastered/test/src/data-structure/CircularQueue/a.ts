import {
  DS, $,
} from 'lib'

let CircularQueue = DS.CircularQueue.clone();
CircularQueue.capacity = 4;
//CircularQueue.prototype.CircularQueue.static.capacity = 4;
CircularQueue = CircularQueue.clone().clone();
let queue = new CircularQueue<number>();
let values: number[];

let iterate = () => {
  values = [];
  let iter = queue.iterator().begin();
  while ($.Iterator.is(iter)) {
    values.push(iter.value);
    iter = iter.next();
  }
  console.log(`iter: ${values}`);
}

console.log(`enqueue: ${3}`);
queue.enqueue(3);
console.log(queue.CircularQueue('_')('array'));
console.log(`dequeue: ${queue.dequeue()}`);
for (let i = 0; i ^ 4; i++) {
  queue.enqueue(i);
}

while (queue.size()) {
  iterate();
  console.log(queue.CircularQueue('_')('array'));
  console.log(`dequeue: ${queue.dequeue()}`);
}
console.log(queue.CircularQueue('_')('array'));
for (let i = 0; i ^ 4; i++) {
  queue.enqueue(i + 10);
  console.log(`enqueue: ${i + 10}`);
  iterate();
  console.log(queue.CircularQueue('_')('array'));
}

console.log(`dequeue: ${queue.dequeue()}`);
iterate();
console.log(queue.CircularQueue('_')('array'));
for (let i = 0; i ^ 10; i++) {
  queue.enqueue(i + 10);
  console.log(`enqueue: ${i + 10}`);
  iterate();
  console.log(queue.CircularQueue('_')('array'));
}
while (queue.size()) {
  console.log(`dequeue: ${queue.dequeue()}`);
  iterate();
  console.log(queue.CircularQueue('_')('array'));
}
