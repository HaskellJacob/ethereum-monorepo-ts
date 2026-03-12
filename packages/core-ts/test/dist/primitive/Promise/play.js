"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var objectEqual = function (a, b) {
    if (typeof a === 'number' || typeof b === 'number') {
        return a === b;
    }
    if (typeof a === 'object') {
        if (typeof b === 'object') {
            for (var k in a) {
                if (!(k in b)) {
                    return false;
                }
                if (!objectEqual(a[k], b[k])) {
                    return false;
                }
            }
            for (var k in b) {
                if (!(k in a)) {
                    return false;
                }
                if (!objectEqual(a[k], b[k])) {
                    return false;
                }
            }
            return true;
        }
        return false;
    }
    return a === b;
};
var log = (function () {
    var prevTimestamp = Date.now();
    var history = [];
    var log = function (msg) {
        var timestamp = Date.now();
        history.push({ msg: msg, elapsedTime: timestamp - prevTimestamp });
        console.log(msg);
        prevTimestamp = timestamp;
    };
    return Object.assign(log, {
        history: history,
        isAlmostEqual: function (otherHistory) {
            if (history.length ^ otherHistory.length) {
                return false;
            }
            return (history.reduce(function (acc, log, i) {
                var otherLog = otherHistory[i];
                var isEqual = isAlmostEqual(log.elapsedTime, otherLog.elapsedTime);
                console.log([log.elapsedTime, otherLog.elapsedTime, isEqual]);
                if (log.msg instanceof Error && otherLog.msg instanceof Error) {
                    isEqual && (isEqual = log.msg.message === otherLog.msg.message);
                    console.log([log.msg.message, otherLog.msg.message, isEqual]);
                }
                else if (typeof log.msg === 'string' || typeof log.msg === 'number') {
                    isEqual && (isEqual = log.msg === otherLog.msg);
                    console.log([log.msg, otherLog.msg, isEqual]);
                }
                else {
                    isEqual && (isEqual = objectEqual(log.msg, otherLog.msg));
                    console.log([log.msg, otherLog.msg, isEqual]);
                }
                return acc && isEqual;
            }, true));
        }
    });
})();
var isAlmostEqual = function (ms0, ms1) { return ((Math.abs(ms0 - ms1) / 1e3) < 5e-2); };
;
(function () {
    Array.apply(void 0, Array(4)).reduce(function (acc, _, i) { return (acc.then(function () { return log({ i: i }); }).then(function () { return new lib_1.$PromiseES6(function (r) { return setTimeout(r, 1e3); }); })); }, lib_1.$PromiseES6.resolve())
        .then(function () {
        log('msg-0');
        return lib_1.$PromiseES6.reject(new Error('err-0'));
    })
        .catch(function (reason) {
        log('msg-1');
        log(reason);
        return (new lib_1.$PromiseES6(function (r) { return setTimeout(r, 3e3); })
            .then(function () { return log('msg-2'); })
            .then(function () { throw new Error('err-1'); }));
    })
        .catch(log)
        .then(function () { return log('msg-3'); })
        .catch(function () { return log('msg-4'); })
        .then(function () { return (new lib_1.$PromiseES6(function (r) { return setTimeout(r, 3e3); })
        .then(function () { return lib_1.$PromiseES6.reject(new Error('err-2')); })); })
        .catch(log)
        .then(function () {
        console.log(log.history);
        if (!log.isAlmostEqual([
            { msg: { i: 0 }, elapsedTime: 0 },
            { msg: { i: 1 }, elapsedTime: 1e3 },
            { msg: { i: 2 }, elapsedTime: 1e3 },
            { msg: { i: 3 }, elapsedTime: 1e3 },
            { msg: 'msg-0', elapsedTime: 1e3 },
            { msg: 'msg-1', elapsedTime: 0 },
            { msg: new Error('err-0'), elapsedTime: 0 },
            { msg: 'msg-2', elapsedTime: 3e3 },
            { msg: new Error('err-1'), elapsedTime: 0 },
            { msg: 'msg-3', elapsedTime: 3 },
            { msg: new Error('err-2'), elapsedTime: 3e3 },
        ])) {
            throw new Error('not equal');
        }
    });
})();
;
(function () {
    var promise = lib_1.$PromiseES6.await(2e3).then(function () { return 'test'; });
    promise.then(console.log).then(function () { return lib_1.$PromiseES6.await(2e3); }).then(function () { return promise.then(function (v) { return console.log({ v: v }); }); });
    promise.then(function (r) { return console.log({ r: r }); }).then(function () { return promise.then(function (s) { return console.log({ s: s }); }); });
});
;
(function () {
    lib_1.$PromiseES6.all('lol', lib_1.$PromiseES6.await(3e3).then(function () { return 1; }).then(function (_) { return (console.log(_), _); }), lib_1.$PromiseES6.await(6e3).then(function () { return 'testing'; }).then(function (_) { return (console.log(_), _); }), lib_1.$PromiseES6.await(4e3).then(function () { return lib_1.$PromiseES6.reject(new Error('killer')); }))
        .then(function (resp) { return console.log({ resp: resp }); })
        .then(function () { return (lib_1.$PromiseES6.reject(new Error('york'))); })
        .then(function () { return console.log('1'); })
        .catch(function (reason) {
        console.log('caught reason');
        console.log(reason);
    })
        .then(function () { return console.log('end'); });
});
;
(function () {
    lib_1.$PromiseES6.reject(new Error('killer'));
});
;
(function () {
    lib_1.$PromiseES6.race(lib_1.$PromiseES6.await(2e3).then(function () { return 'testing'; }).then(function (_) { return (console.log(_), _); }), lib_1.$PromiseES6.await(4e3).then(function () { return lib_1.$PromiseES6.reject(new Error('killer')); }))
        .then(function (e) { return console.log({ e: e }); }, console.error);
});
;
(function () {
    lib_1.$PromiseES6.any(lib_1.$PromiseES6.await(2e3).then(function () { return 'testing'; }).then(function (_) { return (console.log(_), _); }).then(function () { return lib_1.$PromiseES6.reject(321); }), lib_1.$PromiseES6.await(4e3).then(function () { return lib_1.$PromiseES6.reject(new Error('killer')); }))
        .then(function (e) { return console.log({ e: e }); }, console.error);
});
