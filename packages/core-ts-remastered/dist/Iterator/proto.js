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
exports.Iterator = void 0;
var $ = __importStar(require("lib/$0"));
var Iterator = /** @class */ (function () {
    function Iterator(thunk, value) {
        this.next = this.evaluate;
        this.end = this.evaluateAll;
        this.thunk = thunk;
        this.value = value;
        this.shouldSkip = false;
    }
    Iterator.prototype.skip = function () {
        this.shouldSkip = true;
        return this;
    };
    Iterator.prototype.transplant = function (next) {
        this.thunk = next.thunk;
        this.value = next.value;
        this.shouldSkip = next.shouldSkip;
    };
    Iterator.prototype.begin = function () {
        return this;
    };
    Iterator.prototype.evaluate = function () {
        var iterator = this.thunk();
        while (iterator instanceof _a && iterator.shouldSkip) {
            iterator = iterator.thunk();
        }
        return iterator;
    };
    Iterator.prototype.evaluateAll = function (args) {
        var resolve = args.resolve, reject = args.reject, onNext = args.onNext, onResolve = args.onResolve;
        ;
        (function loop(iterator) {
            try {
                if (iterator instanceof _a) {
                    var value = iterator.value;
                    onNext(function () { return loop(iterator.next()); }, reject, value);
                }
                else {
                    var value_1 = iterator;
                    onResolve(function () { return resolve(value_1); }, reject, value_1);
                }
            }
            catch (err) {
                reject(err);
            }
        })(this.begin());
    };
    var _a;
    _a = Iterator;
    Iterator.Y = (function (Gen) {
        return $.Y(Gen);
    });
    Iterator.Generator = _a.Y;
    return Iterator;
}());
exports.Iterator = Iterator;
exports.default = Iterator;
