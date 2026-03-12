"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var tx_1 = require("../../dist/tx");
var logger_1 = __importDefault(require("../../dist/middleware/logger"));
var lib_1 = require("lib");
var store = ((0, logger_1.default)((0, tx_1.tx)({ todos: [] })));
var ADD_TODO;
ADD_TODO = function (task) { return (function (_a) {
    var update = _a.update;
    return update(['todos'], function (todos) { return (console.log({ todos: todos }), __spreadArray(__spreadArray([], todos, true), [{ task: task }], false)); });
}); };
console.log(JSON.stringify({
    diffs: store.commit([], ADD_TODO, 'Start using tinyX')
}, null, 2));
console.log(JSON.stringify({
    diffs: store.commit(['todos'], (0, lib_1.$create)(function (newTasks) { return function (_a) {
        var update = _a.update;
        update([], function (tasks) { return __spreadArray(__spreadArray([], tasks, true), newTasks, true); });
    }; }), [{ task: 'yo' }, { task: 'lol' }])
}, null, 2));
console.log({
    todos: store.get(['todos'])
});
console.log({
    index1: (0, tx_1.select)(store, function (state) { return ['todos']; }).get([1])
});
