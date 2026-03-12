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
exports.guard = void 0;
var type_1 = require("lib/type-guard/type");
var TP = __importStar(require("lib/type-primitive"));
var Object_1 = require("lib/type-guard/Object");
var common_1 = require("lib/common");
var GuardErrorSymbol = Symbol('GuardError');
var isGuardError = function (value) { return (value !== undefined &&
    value !== null &&
    !!value[GuardErrorSymbol]); };
var newGuardError;
newGuardError = function (value) {
    var _a;
    return (TP.Object.assign(value, (_a = {},
        _a[GuardErrorSymbol] = TP.Bool(true),
        _a)));
};
var guard = function (guard) { return function (value) {
    var recGuard;
    recGuard = (0, common_1.$define)(function (f) { return function (guard, value, recGuard) {
        if (recGuard === void 0) { recGuard = f(); }
        if ((0, type_1.isTypeGuard)(guard)) {
            if (isObjectTypeGuard(guard) &&
                (0, Object_1.Object)({})(value)) {
                var objGuard = guard;
                for (var key in guard) {
                    try {
                        var thisGuard = objGuard[key];
                        if (key in value) {
                            var subValue = value[key];
                            if (thisGuard(subValue)) {
                            }
                            else {
                                recGuard(thisGuard, subValue);
                            }
                        }
                        else {
                            throw newGuardError({
                                tag: thisGuard.tag,
                                path: [],
                                value: undefined,
                            });
                        }
                    }
                    catch (guardError) {
                        if (isGuardError(guardError)) {
                            guardError.path.push(key);
                        }
                        throw guardError;
                    }
                }
            }
            else if (!guard(value)) {
                throw newGuardError({
                    tag: guard.tag,
                    path: [],
                    value: value,
                });
            }
            return;
        }
        throw new Error("!isTypeGuard(guard)");
    }; });
    recGuard(guard, value);
    return value;
}; };
exports.guard = guard;
exports.guard = guard = function (guard) { return function (value) {
    value = guard.parse(value);
    var result = guard.validate(value);
    if (result.type === 'error') {
        result.stackTrace.path.reverse();
        throw result.stackTrace;
    }
    return value;
}; };
var isObjectTypeGuard;
isObjectTypeGuard = function (guard) { return guard.tag[0] === 'Object'; };
