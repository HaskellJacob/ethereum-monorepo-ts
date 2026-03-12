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
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("lib/deprecated/type-guard/TypeGuard"), exports);
__exportStar(require("lib/deprecated/type-guard/Any"), exports);
__exportStar(require("lib/deprecated/type-guard/Array"), exports);
__exportStar(require("lib/deprecated/type-guard/Bool"), exports);
__exportStar(require("lib/deprecated/type-guard/Int"), exports);
__exportStar(require("lib/deprecated/type-guard/Number"), exports);
__exportStar(require("lib/deprecated/type-guard/Intersection"), exports);
__exportStar(require("lib/deprecated/type-guard/Lazy"), exports);
__exportStar(require("lib/deprecated/type-guard/Object"), exports);
__exportStar(require("lib/deprecated/type-guard/Optional"), exports);
__exportStar(require("lib/deprecated/type-guard/Null"), exports);
__exportStar(require("lib/deprecated/type-guard/Undefined"), exports);
__exportStar(require("lib/deprecated/type-guard/String"), exports);
__exportStar(require("lib/deprecated/type-guard/Stringified"), exports);
__exportStar(require("lib/deprecated/type-guard/Union"), exports);
