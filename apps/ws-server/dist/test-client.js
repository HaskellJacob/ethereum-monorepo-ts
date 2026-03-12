"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ws_1 = require("ws");
var ws = new ws_1.WebSocket('ws://127.0.0.1:8080/');
ws
    .on('open', function () {
    console.log('The client receives "open" event.');
    ws.send('abc-123 ?');
})
    .on('message', function (data, isBinary) {
    console.log('The client receives "message" event.');
    console.log(data.toString());
});
