"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypeGuard = void 0;
require("@jacob-haskell-curry/core/type-plus");
var TypeGuard = /** @class */ (function () {
    function TypeGuard(validate, tag, fullTag) {
        this.validate = validate(this);
        this.tag = tag;
        this.fullTag = fullTag;
        this.parent = null;
    }
    TypeGuard.prototype.exec = function (target) {
        var validate = this.validate;
        return function (resolve, reject) {
            validate(target)(resolve, function (guard, err) { return reject({ guard: guard, err: err }); }, function (next) { return function () { return queueMicrotask(next); }; });
        };
    };
    TypeGuard.prototype.guard = function (target) {
        var isValid = false;
        this.validate(target)(function () { isValid = true; }, function () { }, function (next) { return next; });
        return isValid;
    };
    TypeGuard.prototype.asyncGuard = function (target) {
        var _this = this;
        return function (onResolve, onReject) {
            return _this.exec(target)(function () { return onResolve(target); }, onReject);
        };
    };
    TypeGuard.prototype.path = function () {
        var guard = this;
        var path = [guard.tag];
        while (guard.parent) {
            guard = guard.parent;
            path.push(guard.tag);
        }
        path.reverse();
        return path;
    };
    TypeGuard.prototype.toString = function () {
        return JSON.stringify(this.fullTag(0), null, 2);
    };
    TypeGuard.prototype.belong = function (parent) {
        this.parent = parent;
        return this;
    };
    TypeGuard.prototype.own = function () {
        var children = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            children[_i] = arguments[_i];
        }
        var current = this;
        children.forEach(function (child) {
            child.parent = current;
        });
        return this;
    };
    return TypeGuard;
}());
exports.TypeGuard = TypeGuard;
exports.default = TypeGuard;
