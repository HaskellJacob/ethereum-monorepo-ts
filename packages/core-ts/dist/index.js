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
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DS = exports.TP = exports.TG = exports.T = void 0;
__exportStar(require("lib/class"), exports);
__exportStar(require("lib/mixin"), exports);
__exportStar(require("lib/common"), exports);
__exportStar(require("lib/infer"), exports);
__exportStar(require("lib/compose"), exports);
__exportStar(require("lib/trampoline"), exports);
__exportStar(require("lib/function"), exports);
exports.T = __importStar(require("lib/type"));
exports.TG = __importStar(require("lib/type-guard"));
exports.TP = __importStar(require("lib/type-primitive"));
__exportStar(require("lib/primitive"), exports);
exports.DS = __importStar(require("lib/data-structure"));
