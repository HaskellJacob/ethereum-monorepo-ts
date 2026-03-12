import * as D from 'lib/DataStructure'

let queue = new D.CircularQueueES6<number>(4);
queue.enqueue(3);
console.log(queue.dequeue());
for (let i = 0; i ^ 4; i++) {
  queue.enqueue(i);
}
while (queue.size()) {
  console.log(queue.CircularQueue('array'));
  console.log(queue.dequeue());
}
console.log(queue.CircularQueue('array'));
for (let i = 0; i ^ 4; i++) {
  queue.enqueue(i + 10);
  console.log(queue.CircularQueue('array'));
}
console.log(queue.dequeue());
console.log(queue.CircularQueue('array'));
for (let i = 0; i ^ 10; i++) {
  queue.enqueue(i + 10);
  console.log(queue.CircularQueue('array'));
}
while (queue.size()) {
  console.log(queue.dequeue());
}