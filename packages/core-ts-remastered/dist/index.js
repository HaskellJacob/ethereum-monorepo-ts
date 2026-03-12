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
exports.CT = exports.DS5 = exports.DS = exports.TG = exports.T = exports.$ = void 0;
var $ = __importStar(require("lib/$"));
exports.$ = $;
var T = __importStar(require("lib/primitive"));
exports.T = T;
var TG = __importStar(require("lib/type-guard"));
exports.TG = TG;
var DS = __importStar(require("lib/data-structure"));
exports.DS = DS;
var DS5 = __importStar(require("lib/data-structure/es5"));
exports.DS5 = DS5;
var CT = __importStar(require("lib/container"));
exports.CT = CT;
exports.default = $;
