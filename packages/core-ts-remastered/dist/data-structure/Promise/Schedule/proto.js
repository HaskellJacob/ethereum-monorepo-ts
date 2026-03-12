"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var impl_1 = require("lib/data-structure/Promise/impl");
var impl_2 = require("lib/data-structure/Promise/Deferred/impl");
var Schedule = /** @class */ (function (_super) {
    __extends(Schedule, _super);
    function Schedule(runSchedule) {
        var _this = _super.call(this) || this;
        _this.run = function () { return runSchedule(_this.resolve); };
        return _this;
    }
    Schedule.defaultRunSchedule = (function (resolve) {
        setTimeout(function () {
            resolve();
        }, 1e2);
    });
    Schedule.concurrentRunSchedule = function (concurrency, period, onUnthrottle) {
        if (period === void 0) { period = 1e3; }
        if (onUnthrottle === void 0) { onUnthrottle = function () { }; }
        var count = concurrency;
        return function (resolve) {
            if (count > 0) {
                count--;
                resolve();
            }
            else {
                count = concurrency - 1;
                setTimeout(function () {
                    resolve();
                    onUnthrottle();
                }, period);
            }
        };
    };
    return Schedule;
}((impl_2.Deferred.ES6)));
var Scheduler = /** @class */ (function () {
    function Scheduler() {
        this.schedules = [];
    }
    Scheduler.prototype.pushSchedule = function (runSchedule) {
        if (runSchedule === void 0) { runSchedule = Schedule.defaultRunSchedule; }
        var schedules = this.schedules;
        var schedule = new Schedule(runSchedule);
        if (schedules.length == 0) {
            schedules.push(schedule);
            schedule = new Schedule(runSchedule);
        }
        var lastSchedule = schedules[schedules.length - 1];
        schedule.run = (function (run) { return (function () {
            lastSchedule.promise.then(run);
        }); })(schedule.run);
        schedules.push(schedule);
    };
    Scheduler.prototype.shiftSchedule = function () {
        var schedules = this.schedules;
        if (schedules.length > 0) {
            var schedule = schedules.shift();
            schedule.run();
            return schedule;
        }
        throw new Error;
    };
    Scheduler.prototype.schedule = function (runSchedule) {
        var _this = this;
        return function (f) { return function () {
            _this.pushSchedule(runSchedule);
            var schedule = _this.shiftSchedule();
            var cap = new impl_2.Deferred.ES6();
            var schedulePromise = schedule.promise;
            schedule.promise = schedule.promise.then(function () { return cap.promise; });
            return 0 ||
                schedulePromise.then(f).then(function (_) { return (cap.resolve(), _); }, function (_) { cap.reject(_); throw _; });
        }; };
    };
    return Scheduler;
}());
var runSchedule0 = Schedule.concurrentRunSchedule(2, 3e3, function () { return console.log('~~~~~'); });
var f = function () { return (new impl_1.Promise.ES6(function (r) { return setTimeout(r, 1e3); })
    .then(function () {
    console.log('yo');
})); };
function f0() {
    var schedules = [];
    var pushSchedule;
    pushSchedule = function (runSchedule) {
        if (runSchedule === void 0) { runSchedule = Schedule.defaultRunSchedule; }
        var schedule = new Schedule(runSchedule);
        if (schedules.length == 0) {
            schedules.push(schedule);
            schedule = new Schedule(runSchedule);
        }
        var lastSchedule = schedules[schedules.length - 1];
        schedule.run = (function (run) { return (function () {
            lastSchedule.promise.then(run);
        }); })(schedule.run);
        schedules.push(schedule);
    };
    var shiftSchedule;
    shiftSchedule = function () {
        if (schedules.length > 0) {
            var schedule = schedules.shift();
            schedule.run();
            return schedule;
        }
        throw new Error;
    };
    var applySchedule;
    applySchedule = function (runSchedule) { return function (f) { return (function () {
        pushSchedule(runSchedule);
        var schedule = shiftSchedule();
        var cap = new impl_2.Deferred.ES6();
        var schedulePromise = schedule.promise;
        schedule.promise = schedule.promise.then(function () { return cap.promise; });
        return 0 ||
            schedulePromise.then(f).then(function (_) { return (cap.resolve(), _); }, function (_) { cap.reject(_); throw _; });
    }); }; };
    f = applySchedule(runSchedule0)(f);
    for (var i = 0; i < 20; i++) {
        f();
    }
}
function f1() {
    var scheduler = new Scheduler;
    f = scheduler.schedule(runSchedule0)(f);
    for (var i = 0; i < 20; i++) {
        f();
    }
}
f1();
