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
var store = (0, logger_1.default)((0, tx_1.tx)({
    manualState: {
        tasks: [],
        id: 0,
    },
    autoState: {
        numEasyTasks: 0,
        numHardTasks: 0,
    }
}));
var UPDATE_NUM_EASY_TASKS;
UPDATE_NUM_EASY_TASKS = function (numNewEasyTasks) { return function (_a) {
    var update = _a.update;
    update(['autoState', 'numEasyTasks'], function (numTasks) { return numTasks + numNewEasyTasks; });
}; };
var UPDATE_NUM_HARD_TASKS;
UPDATE_NUM_HARD_TASKS = function (numNewHardTasks) { return function (_a) {
    var update = _a.update;
    update([], function (numTasks) { return numTasks + numNewHardTasks; });
}; };
var ADD_TASKS;
ADD_TASKS = function (newTasks) { return function (_a) {
    var update = _a.update, apply = _a.apply;
    var numEasyTasks = 0;
    var numHardTasks = 0;
    update(['manualState', 'tasks'], function (tasks) {
        var nextTasks = __spreadArray([], tasks, true);
        newTasks.forEach(function (task) {
            nextTasks.push(task);
            if (task.difficulty === 'easy')
                numEasyTasks++;
            else if (task.difficulty === 'hard')
                numHardTasks++;
        });
        return nextTasks;
    });
    apply(['autoState', 'numHardTasks'], UPDATE_NUM_HARD_TASKS(numHardTasks));
    apply([], UPDATE_NUM_EASY_TASKS(numEasyTasks));
}; };
var REMOVE_TASKS;
REMOVE_TASKS = function (names) { return function (_a) {
    var get = _a.get, update = _a.update, apply = _a.apply;
    var nextNumEasyTasks = 0;
    var nextNumHardTasks = 0;
    update(['manualState', 'tasks'], function (tasks) { return (tasks.filter(function (task) {
        var shouldInclude = names.every(function (name) { return name !== task.name; });
        if (shouldInclude) {
            if (task.difficulty === 'easy')
                nextNumEasyTasks++;
            else if (task.difficulty === 'hard')
                nextNumHardTasks++;
        }
        return shouldInclude;
    })); });
    var _b = get(['autoState']), numEasyTasks = _b.numEasyTasks, numHardTasks = _b.numHardTasks;
    apply(['autoState', 'numHardTasks'], UPDATE_NUM_HARD_TASKS(nextNumHardTasks - numHardTasks));
    apply([], UPDATE_NUM_EASY_TASKS(nextNumEasyTasks - numEasyTasks));
}; };
var easyTask = function (name) { return ({ difficulty: 'easy', name: name }); };
var hardTask = function (name) { return ({ difficulty: 'hard', name: name }); };
var log = function (value) { return console.log(JSON.stringify(value, null, 2)); };
var unsubscribe0 = (0, tx_1.select)(store, function () { return ['autoState', 'numEasyTasks']; }).subscribe(function (numEasyTasks) {
    console.log('Subscription ------------------------');
    log({ numEasyTasks: numEasyTasks });
});
(0, tx_1.select)(store, function () { return ['autoState', 'numHardTasks']; }).subscribe(function (numHardTasks) {
    console.log('Subscription ------------------------');
    log({ numHardTasks: numHardTasks });
});
var diffs = store.commit([], ADD_TASKS, [easyTask('a'), hardTask('b'), hardTask('c'), hardTask('d')]);
var state = store.get([]);
log({ state: state });
var state1 = ((0, tx_1.select)(store, function (state) { return ['manualState', 'tasks', state.autoState.numHardTasks - 1]; })
    .get([]));
log({ state1: state1 });
store.commit([], ADD_TASKS, [easyTask('e'), easyTask('f'), hardTask('g'), hardTask('h')]);
state = store.get([]);
log({ state: state });
unsubscribe0();
store.commit([], REMOVE_TASKS, ['a', 'e']);
state = store.get([]);
log({ state: state });
var newTransaction;
newTransaction = function (gen) { return gen; };
(0, tx_1.select)(store, function () { return ['manualState']; }).commit([], newTransaction(function (payload) { return function (_a) {
    var set = _a.set;
    set(['id'], payload);
}; }), 321);
state = store.get([]);
log({ state: state });
