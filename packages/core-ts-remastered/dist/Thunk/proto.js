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
exports.Thunk = void 0;
var $ = __importStar(require("lib/$0"));
var Thunk = /** @class */ (function () {
    function Thunk(thunk) {
        this.next = this.evaluate;
        this.end = this.evaluateAll;
        this.thunk = thunk;
    }
    Thunk.prototype.begin = function () {
        return this;
    };
    Thunk.prototype.evaluate = function () {
        return this.thunk();
    };
    Thunk.prototype.evaluateAll = function (args) {
        var resolve = args.resolve, reject = args.reject, onNext = args.onNext, onResolve = args.onResolve;
        var thunk = this.begin();
        ;
        (function loop() {
            try {
                if (thunk instanceof _a) {
                    thunk = thunk.next();
                    onNext(loop, reject);
                }
                else {
                    var value_1 = thunk;
                    onResolve(function () { return resolve(value_1); }, reject, value_1);
                }
            }
            catch (err) {
                reject(err);
            }
        })();
    };
    var _a;
    _a = Thunk;
    Thunk.Y = (function (Gen) {
        return $.Y(Gen);
    });
    Thunk.Generator = _a.Y;
    return Thunk;
}());
exports.Thunk = Thunk;
exports.default = Thunk;
