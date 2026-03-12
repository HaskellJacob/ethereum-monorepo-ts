"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readable = exports.derived = exports.select = exports.tx = exports.produce = void 0;
var lib_1 = require("lib");
var $getIn;
$getIn = function (o, keyPath) {
    if (keyPath.length == 0)
        return o;
    if (o === null || o === undefined) {
        return undefined;
    }
    var key = keyPath[0], path = keyPath.slice(1);
    return $getIn(o[key], path);
};
var getIn;
getIn = $getIn;
var $setIn;
$setIn = function (o, keyPath, value) {
    if (o === null || o === undefined)
        return o;
    if (keyPath.length == 0)
        return value;
    var key = keyPath[0], path = keyPath.slice(1);
    o[key] = $setIn(o[key], path, value);
    return o;
};
var setIn;
setIn = $setIn;
var $updateIn;
$updateIn = function (o, keyPath, updater) {
    var oldValue = $getIn(o, keyPath);
    var value = updater(oldValue);
    return $setIn(o, keyPath, value);
};
var updateIn;
updateIn = $updateIn;
var $deleteIn;
$deleteIn = function (o, keyPath) {
    if (keyPath.length == 0)
        return o;
    var key = keyPath[0], path = keyPath.slice(1);
    if (path.length == 0) {
        delete o[key];
        return o;
    }
    return $setIn(o, [key], $deleteIn(o[key], path));
};
var deleteIn;
deleteIn = $deleteIn;
var prepend;
prepend = function (record, prefixKeyPath) { return function (_a) {
    var keyPath = _a.keyPath, rest = __rest(_a, ["keyPath"]);
    return record(__assign({ keyPath: __spreadArray(__spreadArray([], prefixKeyPath, true), keyPath, true) }, rest));
}; };
var produce;
exports.produce = produce;
exports.produce = produce = (function (mutation, record, equals) {
    if (record === void 0) { record = function () { }; }
    if (equals === void 0) { equals = function (a, b) { return a === b; }; }
    return function (state) {
        var contract = (0, lib_1.$placeholder)({});
        contract.get = function (keyPath) { return getIn(state, keyPath); };
        contract.set = function (keyPath, newValue) {
            var oldValue = contract.get(keyPath);
            /*if (equals(newValue, oldValue))
              return state;*/
            record({ newValue: newValue, oldValue: oldValue, keyPath: keyPath });
            return state = setIn(state, keyPath, newValue);
        };
        contract.update = function (keyPath, updater) {
            var oldValue = contract.get(keyPath);
            var newValue = updater(oldValue);
            return state = contract.set(keyPath, newValue);
        };
        contract.remove = function (keyPath) {
            var oldValue = contract.get(keyPath);
            record({ keyPath: keyPath, oldValue: oldValue });
            return state = deleteIn(state, keyPath);
        };
        contract.apply = function (keyPath, innerMutation) { return (state = updateIn(state, keyPath, produce(innerMutation, prepend(record, keyPath)))); };
        mutation(contract);
        return state;
    };
});
var writable;
writable = (function (state, equals) {
    if (equals === void 0) { equals = function (a, b) { return a === b; }; }
    var store = {};
    var subscribers = new Set();
    store.get = function () { return state; };
    store.set = function (newState) {
        /*if (equals(newState, state))
          return false;*/
        state = newState;
        subscribers.forEach(function (subscriber) { return subscriber(state); });
        return true;
    };
    store.update = function (updater) { return store.set(updater(state)); };
    store.subscribe = function (subscriber) {
        subscribers.add(subscriber);
        subscriber(state);
        return function () { return subscribers.delete(subscriber); };
    };
    return store;
});
var tx;
exports.tx = tx;
exports.tx = tx = (function (initialState, equals) {
    if (equals === void 0) { equals = function (a, b) { return a === b; }; }
    var _a = writable(initialState, equals), subscribe = _a.subscribe, get = _a.get, update = _a.update;
    var store = {};
    store.subscribe = subscribe;
    store.get = function (keyPath) { return getIn(get(), keyPath); };
    store.commit = function (keyPath, transaction, payload) {
        var diffs = [];
        update(function (state) { return (updateIn(state, keyPath, produce(transaction(payload), prepend(function (diff) { return diffs.push(diff); }, keyPath), equals))); });
        return diffs;
    };
    return store;
});
var derived;
exports.derived = derived;
exports.derived = derived = (function (_a, selector, equals) {
    var subscribe = _a.subscribe, get = _a.get;
    var store = {};
    var derivedStore = writable((0, lib_1.$placeholder)(), equals);
    var compute;
    compute = function (state) { return derivedStore.set(selector(state)); };
    compute(get());
    var subscriberCount = 0;
    var stop = function () { };
    store.get = function (keyPath) { return (getIn(derivedStore.get(), keyPath)); };
    store.subscribe = function (subscriber) {
        if (subscriberCount++ == 0) {
            stop = subscribe(compute);
        }
        var unsubscriber = derivedStore.subscribe(subscriber);
        return function () {
            unsubscriber();
            if (--subscriberCount == 0)
                stop();
        };
    };
    return store;
});
var $select;
$select = (function (_a, selector) {
    var subscribe = _a.subscribe, get = _a.get, commit = _a.commit;
    var readableStore = readable({ subscribe: subscribe, get: get });
    var selectorCommit;
    selectorCommit = function (rootKeyPath, keyPath, transaction, payload) { return (commit.call(null, __spreadArray(__spreadArray([], rootKeyPath, true), keyPath, true), transaction, payload)); };
    var derivedStore = derived(readableStore, function (state) { return get(selector(state)); });
    var store = __assign({}, derivedStore);
    store.commit = function (keyPath, transaction, payload) {
        var rootKeyPath = selector(readableStore.get());
        return (selectorCommit(rootKeyPath, keyPath, transaction, payload)
            .map(function (_a) {
            var keyPath = _a.keyPath, rest = __rest(_a, ["keyPath"]);
            return (__assign({ keyPath: keyPath.slice(rootKeyPath.length) }, rest));
        }));
    };
    return store;
});
var select;
exports.select = select;
exports.select = select = (0, lib_1.$placeholder)($select);
var readable;
exports.readable = readable;
exports.readable = readable = (function (store) {
    var nextStore = {};
    nextStore.subscribe = store.subscribe;
    nextStore.get = function () { return store.get([]); };
    return nextStore;
});
