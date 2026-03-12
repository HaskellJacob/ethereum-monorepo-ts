"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stringified = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var __1 = __importDefault(require(".."));
var Stringified = (function (parse) {
    return function (guard) {
        return __1.default.applyL(new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject) {
            if (typeof target === 'string' &&
                guard.guard(parse(target))) {
                resolve(self);
            }
            else {
                reject(self);
            }
        }; }; }, 'Stringified', function (depth) { return ['Stringified', guard.fullTag(depth + 1)]; }))(function (thisGuard) { return Object.assign(thisGuard, {
            parse: __1.default.create(function (str) {
                var target = parse(str);
                if (guard.guard(target))
                    return target;
                throw new Error;
            }),
        }); });
    };
});
exports.Stringified = Stringified;
exports.default = Stringified;
