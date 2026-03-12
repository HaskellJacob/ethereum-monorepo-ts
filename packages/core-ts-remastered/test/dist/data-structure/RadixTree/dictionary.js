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
var lib_1 = require("lib");
var fs = __importStar(require("fs"));
var buffer_1 = require("buffer");
var RadixTreeES6 = (function () {
    var RadixTree = lib_1.DS.RadixTree.ES6.clone().clone();
    RadixTree = lib_1.DS.NAryTree.hof.reflect()(RadixTree);
    RadixTree.prototype.new = function (value) { return new RadixTreeES6(lib_1.$.placeholder(value)); };
    return RadixTree;
})();
var RadixTree = RadixTreeES6;
var memoryUsage = function () {
    var _usage = process.memoryUsage();
    var usage = {
        heapTotal: (_usage.heapTotal >>> 20),
        heapUsed: (_usage.heapUsed >>> 20),
    };
    return usage;
};
var read;
read = (function (blobpath, delimiter, callback, step) {
    if (step === void 0) { step = 5; }
    return new Promise(function (resolve, reject) {
        var fd = fs.openSync(blobpath, 'r');
        var buf = new Uint8Array(step);
        var offset = 0;
        var sizeDelimiter = buffer_1.Buffer.from(delimiter, 'utf8').length;
        ;
        (function read(i, position, accChunk) {
            if (i === void 0) { i = 0; }
            if (position === void 0) { position = 0; }
            if (accChunk === void 0) { accChunk = ''; }
            try {
                var sizeRead = fs.readSync(fd, buf, offset, step, position);
                if (sizeRead == 0) {
                    Promise.resolve().then(function () { return callback(accChunk, resolve, resolve, i); }).catch(reject);
                }
                else {
                    var chunk = buffer_1.Buffer.from(buf.subarray(0, sizeRead)).toString('utf8');
                    var iDelimiter = chunk.indexOf(delimiter);
                    var nextPosition_1 = position;
                    var next_1 = function () { return read(i + 1, nextPosition_1); };
                    if (iDelimiter < 0) {
                        nextPosition_1 += step;
                    }
                    else {
                        nextPosition_1 += iDelimiter + sizeDelimiter;
                        chunk = chunk.slice(0, iDelimiter);
                    }
                    accChunk += chunk;
                    if (iDelimiter < 0)
                        read(i, nextPosition_1, accChunk);
                    else
                        Promise.resolve().then(function () { return callback(accChunk, next_1, resolve, i); }).catch(reject);
                }
            }
            catch (err) {
                reject(err);
            }
        })();
    });
});
function test0() {
    var buf = new Uint8Array(10);
    var fd = fs.openSync('a.txt', 'r');
    var size = fs.readSync(fd, buf, 0, 10, 0);
    console.log({ size: size, c: buffer_1.Buffer.from(buf.subarray(0, size)).toString('utf8') });
}
var writeFile = (function () {
    var i = 0;
    var accData = '';
    return 0 ||
        (function (blobpath, data, flush) {
            if (flush === void 0) { flush = false; }
            accData += data;
            if (flush || ((++i) == 1e2)) {
                fs.appendFileSync(blobpath, accData);
                i = 0;
                accData = '';
            }
        });
})();
var fn = (function (fns) {
    return 0 ||
        (function (tag) { return fns[tag](); });
})({
    readFile: function () {
        read('words_alpha.txt', '\n', function (chunk, next) {
            console.log({ chunk: chunk.trim() });
            //new Promise(r => setTimeout(r, 1e1)).then(next);
            next();
        }, 1e2)
            .then(function () { return console.log('done'); });
    },
    draw: function () {
        var blobpathOut = 'result.txt';
        var root = new RadixTree('', null);
        read('words_alpha.txt', '\n', function (chunk, next, resolve, index) {
            var key = chunk.trim();
            console.log({
                index: index,
                usage: memoryUsage(),
            });
            root.insert(key);
            if (index < 1e5)
                next();
            else
                resolve();
        }, 1e2)
            .then(function () { return console.log('done'); })
            .then(function () { return (new Promise(function (resolve, reject) {
            root.drawThunk({ depth: 20 }, function (accString, shouldSkipLine) {
                //process.stdout.write(accString);
                writeFile(blobpathOut, accString);
                if (shouldSkipLine) {
                    writeFile(blobpathOut, '\n');
                    //process.stdout.write('\n');
                }
            }).end({
                resolve: resolve,
                reject: reject,
                onNext: function (next, reject) {
                    new Promise(function (r) { return setTimeout(r, 1); })
                        .then(next, reject);
                },
                onResolve: function (resolve, reject, value) {
                    resolve();
                }
            });
        })); })
            .then(function () { return writeFile(blobpathOut, '', true); })
            //.then(() => console.log({size: root.size()}))
            .then(function () { return new Promise(function (r) { return setTimeout(r, 20e3); }); })
            .then(function () { return console.log(root.toString()); });
    },
});
fn('draw');
