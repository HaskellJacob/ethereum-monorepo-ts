"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomInt = exports.randomNumber = exports.seedPRNG = void 0;
const seedrandom_1 = __importDefault(require("seedrandom"));
let prng = (0, seedrandom_1.default)();
let seedPRNG;
exports.seedPRNG = seedPRNG;
exports.seedPRNG = seedPRNG = seed => { prng = (0, seedrandom_1.default)(seed); };
let randomNumber;
exports.randomNumber = randomNumber;
exports.randomNumber = randomNumber = (min, max) => (min + (max - min) * prng.quick());
let randomInt;
exports.randomInt = randomInt;
exports.randomInt = randomInt = (min, max) => {
    let end = max + 1;
    let r = randomNumber(min, end) >>> 0;
    return Math.min(r, max);
};
