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
exports.CircularQueueMixin = exports.CircularQueue = void 0;
var $ = __importStar(require("lib/$"));
var common_1 = require("lib/data-structure/common");
var CircularQueueInternalKeys = {
    CircularQueue: Symbol(),
    array: Symbol(),
    capacity: Symbol(),
    size: Symbol(),
    indexFront: Symbol(),
    wrapIndex: Symbol(),
};
var _ = CircularQueueInternalKeys;
var CircularQueueMixin = (function () {
    return new $.Mixin(new $.Class(function () {
        this[_.CircularQueue] = true;
        var _a = this.ctorArgs()[0], capacity = _a === void 0 ? this.CircularQueue.static.capacity : _a;
        (this[_.array] = []).length = this[_.capacity] = capacity;
        this[_.size] = 0;
        this[_.indexFront] = 0;
    }), function (CircularQueue) {
        CircularQueue.prototype.CircularQueue = (0, common_1.callMethod)(CircularQueue, _);
        var Static = CircularQueue.prototype.CircularQueue.static;
        Static = CircularQueue.prototype.CircularQueue.static = {};
        Static.is = (function (target) {
            return target !== undefined && target !== null && target[_.CircularQueue] === true;
        });
        Static.capacity = 1e2;
        Static.wrapIndex = (function (capacity) {
            return function (index) {
                return index % capacity;
            };
        });
        CircularQueue.prototype.new = function (capacity) {
            return newCircularQueue(this, capacity);
        };
        CircularQueue.prototype.newCircularQueue = function (capacity) {
            return this.new(capacity);
        };
        CircularQueue.prototype[_.wrapIndex] = function (index) {
            return Static.wrapIndex(this[_.capacity])(index);
        };
        CircularQueue.prototype.enqueue = function (value) {
            if (this[_.capacity] < this[_.size] + 1) {
                this.resize(this[_.capacity] << 1);
            }
            this[_.array][this[_.wrapIndex](this[_.indexFront] + this[_.size])] = value;
            this[_.size]++;
        };
        CircularQueue.prototype.enqueueSome = function () {
            var values = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                values[_i] = arguments[_i];
            }
            var newSize = this[_.size] + values.length;
            if (this[_.capacity] < newSize) {
                var newCapacity = this[_.capacity] << 1;
                while (newCapacity < newSize) {
                    newCapacity <<= 1;
                }
                this.resize(newCapacity);
            }
            var iRear = this[_.indexFront] + this[_.size];
            for (var i = 0, n = values.length; i ^ n; i++) {
                this[_.array][this[_.wrapIndex](iRear + i)] = values[i];
            }
            this[_.size] = newSize;
        };
        CircularQueue.prototype.dequeue = function () {
            if (this[_.size] > 0) {
                var value = this[_.array][this[_.indexFront]];
                delete this[_.array][this[_.indexFront]];
                this[_.indexFront] = this[_.wrapIndex](this[_.indexFront] + 1);
                var halfCapacity = this[_.capacity] >> 1;
                if ((--this[_.size]) < halfCapacity) {
                    this.resize(halfCapacity);
                }
                return value;
            }
            throw new Error;
        };
        CircularQueue.prototype.resize = function (capacity) {
            var didResize = false;
            if (capacity < this[_.size]) {
            }
            else {
                didResize = true;
                if (this[_.capacity] < capacity) {
                    this[_.array].length = capacity;
                    var countMove = this[_.wrapIndex](this[_.indexFront] + this[_.size]);
                    moveArray(this[_.array], 0, this[_.array], this[_.capacity], countMove);
                }
                else {
                    var newArray = [];
                    newArray.length = capacity;
                    moveArray(this[_.array], this[_.indexFront], newArray, 0, this[_.size]);
                    this[_.indexFront] = 0;
                    this[_.array] = newArray;
                }
                this[_.capacity] = capacity;
            }
            return didResize;
        };
        CircularQueue.prototype.size = function () {
            return this[_.size];
        };
        CircularQueue.prototype.isEmpty = function () {
            return this[_.size] == 0;
        };
        CircularQueue.prototype.updateAt = function (f, index) {
            var i = this[_.wrapIndex](this[_.indexFront] + index);
            this[_.array][i] = f(this[_.array][i], i, this);
        };
        CircularQueue.prototype.update = function (f, indexFrom, indexTo) {
            if (indexFrom === void 0) { indexFrom = 0; }
            if (indexTo === void 0) { indexTo = this[_.size]; }
            for (var index = indexFrom; index < indexTo; index++) {
                this.updateAt(f, index);
            }
        };
        CircularQueue.prototype.forEach = function (f, indexFrom, indexTo) {
            if (indexFrom === void 0) { indexFrom = 0; }
            if (indexTo === void 0) { indexTo = this[_.size]; }
            for (var index = indexFrom; index < indexTo; index++) {
                f(this[_.array][index], index, this);
            }
        };
        CircularQueue.prototype.iterator = function () {
            var _this = this;
            var iterate;
            iterate = $.Iterator.Y(function (iterate) { return function (index) {
                if (index === void 0) { index = 0; }
                return ((index != _this[_.size]) ?
                    new $.Iterator.ES6(function () { return iterate(index + 1); }, _this[_.array][_this[_.wrapIndex](_this[_.indexFront] + index)]) :
                    new $.Iterator.ES6(function () { return _this[_.array][_this[_.wrapIndex](_this[_.indexFront] + index)]; }, $.placeholder()).skip());
            }; });
            return iterate();
        };
        var moveArray;
        moveArray = function (from, iFrom, to, iTo, count) {
            var wrapFrom = Static.wrapIndex(from.length);
            var wrapTo = Static.wrapIndex(to.length);
            for (var i = 0; i ^ count; i++) {
                var iTo_ = wrapTo(iTo + i);
                var iFrom_ = wrapFrom(iFrom + i);
                to[iTo_] = from[iFrom_];
                delete from[iFrom_];
            }
        };
        return CircularQueue;
    });
});
exports.CircularQueueMixin = CircularQueueMixin;
var CircularQueue = (function () {
    var CircularQueue;
    CircularQueue = (function () {
        var CircularQueue;
        CircularQueue = (function () {
            var CircularQueue;
            CircularQueue = ($.applyL(CircularQueueSuper())($.applyR(function (_) { return CircularQueueMixin()(_); }))(function (_) { return _; }));
            return CircularQueue;
        })();
        var cloneCircularQueue = function () {
            var NextCircularQueue = CircularQueueThunk();
            var callMethod = NextCircularQueue.prototype.CircularQueue;
            $.Class.clone(CircularQueue, NextCircularQueue);
            NextCircularQueue.prototype.CircularQueue = callMethod;
            NextCircularQueue.capacity = CircularQueue.capacity;
            return NextCircularQueue;
        };
        CircularQueue.static = CircularQueue.prototype.CircularQueue.static;
        CircularQueue.static.static = CircularQueue.static;
        CircularQueue.static.ES6 = CircularQueue;
        CircularQueue.static.clone = cloneCircularQueue;
        CircularQueue.static.hof = {};
        $.initializeProperties(CircularQueue.static, CircularQueue);
        return CircularQueue;
    });
    var CircularQueueThunk = CircularQueue;
    CircularQueue.Super = (function () {
        return $.applyL(new $.Class(function (capacity) {
            this.ctorArgs = function () { return [capacity]; };
        }))($.applyR(function (Super) {
            Super.prototype.ctorArgs = function () { throw new ReferenceError; };
            return Super;
        }))(function (_) { return _; });
    });
    var CircularQueueSuper = CircularQueue.Super;
    var Static = CircularQueue().static;
    $.initializeProperties(Static, CircularQueue, 'ES6', 'clone', 'is', 'hof', 'capacity', 'wrapIndex');
    return CircularQueue;
})();
exports.CircularQueue = CircularQueue;
exports.default = CircularQueue;
var newCircularQueue = (function (thisArg, capacity) {
    return new (thisArg.constructor /* || CircularQueue<T0>()*/)(capacity);
});
