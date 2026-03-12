"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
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
exports.TaskMixin = exports.Task = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var TaskInternalKeys = {
    Task: Symbol(),
    fork: Symbol(),
};
var _ = TaskInternalKeys;
var TaskMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        var fork = this.ctorArgs()[0];
        this[_.Task] = true;
        this[_.fork] = fork;
        this.resolve = function () { };
        this.reject = function () { };
    }), function (Task) {
        Task.prototype.Task = (0, common_1.callMethod)(Task, _);
        var Static = Task.prototype.Task.static;
        Static = Task.prototype.Task.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.Task] === true;
        });
        Task.prototype.new = function (fork) {
            return newTask(this, fork);
        };
        Task.prototype.newTask = function (fork) {
            return this.new(fork);
        };
        Task.prototype.fork = function (resolve, reject) {
            this.resolve = $.memoizeEffect(function (value) {
                if (isTask(value)) {
                    value.fork(resolve, reject);
                }
                else {
                    resolve(value);
                }
            });
            this.reject = $.memoizeEffect(reject);
            this[_.fork](this.resolve, this.reject);
            return this;
        };
        Task.prototype.map = function (morphism) {
            var _this = this;
            return 0 ||
                this.newTask(function (resolve, reject) {
                    _this.fork(function (value) {
                        try {
                            resolve(morphism(value));
                        }
                        catch (value) {
                            reject(value);
                        }
                    }, reject);
                });
        };
        Task.prototype.flatMap = function (morphism) {
            var _this = this;
            return 0 ||
                this.newTask(function (resolve, reject) {
                    _this.fork(function (value) {
                        var task = morphism(value);
                        task.fork(resolve, reject);
                    }, reject);
                });
        };
        return Task;
    });
});
exports.TaskMixin = TaskMixin;
var Task = (function () {
    var Task;
    Task = (function () {
        var Task;
        Task = (function () {
            var Task;
            Task = ($.applyL(TaskSuper())($.applyR(function (_) { return TaskMixin()(_); }))(function (_) { return _; }));
            return Task;
        })();
        var cloneTask = function () {
            var NextTask = TaskThunk();
            var callMethod = NextTask.prototype.Task;
            $.Class.clone(Task, NextTask);
            NextTask.prototype.Task = callMethod;
            return NextTask;
        };
        Task.static = Task.prototype.Task.static;
        Task.static.static = Task.static;
        Task.static.ES6 = Task;
        Task.static.clone = cloneTask;
        Task.static.hof = {};
        $.initializeProperties(Task.static, Task);
        return Task;
    });
    var TaskThunk = Task;
    Task.Super = (function () {
        return $.applyL(new $.Class(function (fork) {
            this.ctorArgs = function () { return [fork]; };
        }))($.applyR(function (TaskSuper) {
            TaskSuper.prototype.ctorArgs = function () { throw new ReferenceError; };
            return TaskSuper;
        }))(function (_) { return _; });
    });
    var TaskSuper = Task.Super;
    var Static = Task().static;
    $.initializeProperties(Static, Task, 'ES6', 'clone', 'is', 'hof');
    return Task;
})();
exports.Task = Task;
var newTask = (function (thisArg, fork) {
    return new (thisArg.constructor /* || Task<T0, T1>()*/)(fork);
});
var hof = Task.hof, isTask = Task.is;
exports.default = Task;
