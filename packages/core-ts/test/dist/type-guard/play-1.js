"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var TransactionPayloadTypeGuard = lib_1.TG.Object({
    "tx": lib_1.TG.String,
    "user_id": lib_1.TG.String,
    "user_name": lib_1.TG.String,
    "user_email": lib_1.TG.String,
    "status": lib_1.TG.Union(lib_1.TG.String._('new'), lib_1.TG.String._('pending'), lib_1.TG.String._('order_scheduled'), lib_1.TG.String._('paid')),
    "time": lib_1.TG.String,
    a: lib_1.TG.Number._(0)
});
lib_1.TG.TransactionPayload = TransactionPayloadTypeGuard;
console.log("".concat(lib_1.TG.TransactionPayload));
