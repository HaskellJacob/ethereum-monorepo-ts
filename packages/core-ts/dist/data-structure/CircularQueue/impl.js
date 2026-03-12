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
exports.CircularQueueSymbols = exports.CircularQueueMixin = exports.CircularQueue = void 0;
var TP = __importStar(require("lib/type-primitive"));
var class_1 = require("lib/class");
var mixin_1 = require("lib/mixin");
var common_1 = require("lib/common");
var ArrayProxy_1 = require("lib/primitive/ArrayProxy");
var impl_1 = require("lib/primitive/Fluent/impl");
var CircularQueueSymbols = {
    CircularQueue: Symbol('CircularQueue T0'),
    T0: Symbol('T0'),
    array: Symbol('CircularQueue.array'),
    capacity: Symbol('CircularQueue.capacity'),
    size: Symbol('CircularQueue.size'),
    iFront: Symbol('CircularQueue.iFront'),
    wrapIndex: Symbol('CircularQueue.wrapIndex'),
};
exports.CircularQueueSymbols = CircularQueueSymbols;
var _ = CircularQueueSymbols;
var CircularQueue = (function () {
    var CircularQueue = (function () {
        return (0, common_1.$applyL)(CircularQueueSuper())((0, common_1.$applyR)(function (_) { return (0, impl_1.$Fluent_1_Mixin)()(_); }))((0, common_1.$applyR)(function (_) { return CircularQueueMixin()(_); }))(function (_) { return _; });
    });
    var CircularQueueSuper = (function () {
        return (0, common_1.$applyL)(new class_1.$Class(function (capacity) {
            if (capacity === void 0) { capacity = 1e2; }
            this[_.capacity] = capacity;
        }))((0, common_1.$applyR)(function (CircularQueueSuper) {
            CircularQueueSuper.prototype.capacity = function () {
                return this[_.capacity];
            };
            CircularQueueSuper.prototype.newCircularQueue = function (capacity) { return (new (CircularQueue())(capacity)); };
            return CircularQueueSuper;
        }))(function (_) { return _; });
    });
    return TP.Object.assign(CircularQueue, (0, common_1.$create)({
        Super: CircularQueueSuper,
    }));
})();
exports.CircularQueue = CircularQueue;
var CircularQueueMixin = (function () {
    return new mixin_1.$Mixin(new class_1.$Class(function () {
        this[_.CircularQueue] = true;
        (this[_.array] = new ArrayProxy_1.Array()).length = (this[_.capacity] = this.capacity());
        this[_.size] = 0;
        this[_.iFront] = 0;
    }), function (CircularQueue) {
        CircularQueue.prototype[_.wrapIndex] = function (i) {
            return wrapIndex(this[_.capacity])(i);
        };
        CircularQueue.prototype.enqueue = function (value) {
            if (this[_.capacity] < this[_.size] + 1) {
                this.resize(this[_.capacity] << 1);
            }
            this[_.array][this[_.wrapIndex](this[_.iFront] + this[_.size])] = value;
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
            var iRear = this[_.iFront] + this[_.size];
            for (var i = 0, n = values.length; i ^ n; i++) {
                this[_.array][this[_.wrapIndex](iRear + i)] = values[i];
            }
            this[_.size] = newSize;
        };
        CircularQueue.prototype.dequeue = function () {
            var value = this[_.array][this[_.iFront]];
            this[_.array].deleteAt(this[_.iFront]);
            this[_.iFront] = this[_.wrapIndex](this[_.iFront] + 1);
            var halfCapacity = this[_.capacity] >> 1;
            if (--this[_.size] < halfCapacity) {
                this.resize(halfCapacity);
            }
            return value;
        };
        CircularQueue.prototype.resize = function (capacity) {
            var didResize = false;
            if (capacity < this[_.size]) {
            }
            else {
                didResize = true;
                if (this[_.capacity] < capacity) {
                    this[_.array].length = capacity;
                    var countMove = this[_.wrapIndex](this[_.iFront] + this[_.size]);
                    arrayMove(this[_.array].array(), 0, this[_.array].array(), this[_.capacity], countMove);
                }
                else {
                    var newArray = [];
                    newArray.length = capacity;
                    arrayMove(this[_.array].array(), this[_.iFront], newArray, 0, this[_.size]);
                    this[_.iFront] = 0;
                    this[_.array] = new ArrayProxy_1.Array(newArray);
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
        CircularQueue.prototype.CircularQueue = function (key) {
            return this[_[key]];
        };
        return CircularQueue;
    });
});
exports.CircularQueueMixin = CircularQueueMixin;
var wrapIndex;
;
wrapIndex = function (capacity) { return function (index) { return (index % capacity); }; };
var arrayMove;
arrayMove = function (from, iFrom, to, iTo, count) {
    var wrapFrom = wrapIndex(from.length);
    var wrapTo = wrapIndex(to.length);
    for (var i = 0; i ^ count; i++) {
        to[wrapTo(iTo + i)] = from[wrapFrom(iFrom + i)];
        delete from[wrapFrom(iFrom + i)];
    }
};
