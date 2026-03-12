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
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.T = exports.Error = exports.Function = void 0;
var $T = __importStar(require("lib/type-primitive"));
var TG = __importStar(require("lib/type-guard"));
var T = $T.Object.assign($T, {
    G: TG,
});
exports.T = T;
__exportStar(require("lib/common"), exports);
__exportStar(require("lib/compose"), exports);
__exportStar(require("lib/if"), exports);
__exportStar(require("lib/Y"), exports);
var Function_1 = require("lib/Function");
Object.defineProperty(exports, "Function", { enumerable: true, get: function () { return Function_1.FunctionPlus; } });
__exportStar(require("lib/Tag"), exports);
__exportStar(require("lib/Constructor"), exports);
__exportStar(require("lib/Class"), exports);
__exportStar(require("lib/Mixin"), exports);
__exportStar(require("lib/StrictWeakOrdering"), exports);
__exportStar(require("lib/Thunk"), exports);
__exportStar(require("lib/Iterator"), exports);
__exportStar(require("lib/Range"), exports);
__exportStar(require("lib/FiniteInt"), exports);
__exportStar(require("lib/InfiniteInt"), exports);
exports.Error = __importStar(require("lib/Error"));
