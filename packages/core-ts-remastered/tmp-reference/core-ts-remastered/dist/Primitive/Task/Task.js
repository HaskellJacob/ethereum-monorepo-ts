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
exports.TaskSymbols = exports.Task = void 0;
var Class_1 = require("lib/Common/Class");
var U = __importStar(require("lib/Util"));
var P = __importStar(require("lib/Primitive"));
var TaskSymbols = {
    Task: Symbol('Task<TResolved,TRejected>'),
    TResolved: Symbol('TResolved'),
    TRejected: Symbol('TRejected'),
    fork: Symbol('fork'),
};
exports.TaskSymbols = TaskSymbols;
var Task = (function () {
    var Task = function () { return (function () {
        var Task = new Class_1.Class(function (fork) {
            this[TaskSymbols.Task] = true;
            this[TaskSymbols.TResolved] = U.placeholder();
            this[TaskSymbols.TRejected] = U.placeholder();
            this[TaskSymbols.fork] = fork;
            this.resolve = function () { };
            this.reject = function () { };
        });
        Task.prototype.fork = function (resolve, reject) {
            this.resolve = U.memoizeEffect(function (value) {
                if (TaskAlias.isCanonical(value)) {
                    value.fork(resolve, reject);
                }
                else {
                    resolve(value);
                }
            });
            this.reject = U.memoizeEffect(reject);
            this[TaskSymbols.fork](this.resolve, this.reject);
            return this;
        };
        Task.prototype.map = function (morphism) {
            var _this = this;
            return new (TaskAlias())(function (resolve, reject) {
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
            return new (TaskAlias())(function (resolve, reject) {
                _this.fork(function (value) { morphism(value).fork(resolve, reject); }, reject);
            });
        };
        return Task;
    })(); };
    var isCanonical;
    isCanonical = function (target) { return (target !== undefined && target !== null && !!target[TaskSymbols.Task]); };
    return P.Object.assign(Task, {
        isCanonical: isCanonical,
    });
})();
exports.Task = Task;
var TaskAlias = Task;
