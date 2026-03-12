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
exports.isTypeGuard = exports.newTypeGuard = exports.TypeGuardSymbol = void 0;
var TP = __importStar(require("lib/type-primitive"));
var common_1 = require("lib/common");
var TypeGuardSymbol = Symbol('TypeGuard');
exports.TypeGuardSymbol = TypeGuardSymbol;
var newTypeGuard;
exports.newTypeGuard = newTypeGuard = (function (validate, guard, tag, parse) {
    var _a;
    if (parse === void 0) { parse = function (target) { return target; }; }
    return TP.Object.assign(guard, (0, common_1.$create)((_a = {},
        _a[TypeGuardSymbol] = TP.Bool(true),
        _a.tag = tag,
        _a.validate = (0, common_1.$create)(function (target) { return validate(target, function () { return ({ type: 'success' }); }, function (value) { return ({
            type: 'error',
            stackTrace: {
                tag: tag(0),
                value: value,
                path: [],
            }
        }); }); }),
        _a.toString = function () {
            return JSON.stringify(tag(0), null, 2);
        },
        _a.parse = parse,
        _a)));
});
var isTypeGuard;
exports.isTypeGuard = isTypeGuard = function (value) { return (value !== undefined &&
    value !== null &&
    !!value[TypeGuardSymbol]); };
