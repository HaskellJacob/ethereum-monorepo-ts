"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
var D = __importStar(require("lib/DataStructure"));
var queue = new D.CircularQueueES6(4);
queue.enqueue(3);
console.log(queue.dequeue());
for (var i = 0; i ^ 4; i++) {
    queue.enqueue(i);
}
while (queue.size()) {
    console.log(queue.CircularQueue('array'));
    console.log(queue.dequeue());
}
console.log(queue.CircularQueue('array'));
for (var i = 0; i ^ 4; i++) {
    queue.enqueue(i + 10);
    console.log(queue.CircularQueue('array'));
}
console.log(queue.dequeue());
console.log(queue.CircularQueue('array'));
for (var i = 0; i ^ 10; i++) {
    queue.enqueue(i + 10);
    console.log(queue.CircularQueue('array'));
}
while (queue.size()) {
    console.log(queue.dequeue());
}
