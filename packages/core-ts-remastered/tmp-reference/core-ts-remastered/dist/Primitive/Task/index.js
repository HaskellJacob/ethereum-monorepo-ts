"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskSymbols = exports.Task = void 0;
var Task_1 = require("lib/Primitive/Task/Task");
Object.defineProperty(exports, "TaskSymbols", { enumerable: true, get: function () { return Task_1.TaskSymbols; } });
var TaskAlias = /** @class */ (function () {
    function TaskAlias(fork) {
        return new ((0, Task_1.Task)())(fork);
    }
    TaskAlias.isCanonical = Task_1.Task.isCanonical;
    return TaskAlias;
}());
exports.Task = TaskAlias;
