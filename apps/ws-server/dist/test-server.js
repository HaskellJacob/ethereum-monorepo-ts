"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ws_1 = require("ws");
var core_1 = require("@jacob-haskell-curry/core");
var cleanUp = runSimpleServer();
var shutdown = function (signals) {
    cleanUp().catch(console.error).then(function () { return process.exit(); });
};
process.addListener('uncaughtException', function (err) {
    console.error(err.message);
});
process.removeAllListeners('SIGTERM');
process.removeAllListeners('SIGINT');
process.removeAllListeners('exit');
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
process.on('exit', function (code) {
    console.log('the process gracefully shuts down');
    console.log({ code: code });
});
function runSimpleServer() {
    var deferred = new core_1.T.Deferred.ES6();
    var wss = new ws_1.WebSocketServer({ port: 8080 });
    wss
        .on('listening', function () {
        console.log('The server receives "listening" event.');
    })
        .on('close', function () {
        console.log('The server receives "close" event.');
        deferred.resolve();
    })
        .on('connection', function connection(ws) {
        console.log('The server receives "connection" event.');
        ws
            .on('error', console.error)
            .on('message', function message(data) {
            console.log({ size: wss.clients.size });
            console.log('The server receives "message" event from a client.');
            console.log('received: %s', data.toString());
            this.send("The server received from you \"".concat(data.toString(), "\""));
        })
            .on('close', function () {
            console.log('The server receives "close" event from a client.');
        });
        //ws.send('something');
    });
    return function () {
        wss.close();
        return deferred.promise;
    };
}
