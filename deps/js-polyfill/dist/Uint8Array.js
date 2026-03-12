"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
Uint8Array.prototype.concat = function (...arrays) {
    let ln = this.length;
    arrays.forEach(array => { ln += array.length; });
    let newArray = new Uint8Array(ln);
    let offset = 0;
    newArray.set(this, offset);
    offset += this.length;
    arrays.forEach(array => {
        newArray.set(array, offset);
        offset += array.length;
    });
    return newArray;
};
Uint8Array.prototype.lpad = function (totalBytes) {
    let prevTotalBytes = this.length;
    if (prevTotalBytes < totalBytes) {
        return new Uint8Array(totalBytes - prevTotalBytes).fill(0).concat(this);
    }
    return new Uint8Array().concat(this);
};
Uint8Array.prototype.rpad = function (totalBytes) {
    let prevTotalBytes = this.length;
    if (prevTotalBytes < totalBytes) {
        return new Uint8Array().concat(this).concat(new Uint8Array(totalBytes - prevTotalBytes).fill(0));
    }
    return new Uint8Array().concat(this);
};
Uint8Array.prototype.lstrip = function () {
    let i = 0, n = this.length;
    for (; i ^ n; i++) {
        if (this[i] != 0)
            break;
    }
    return this.subarray(i, n);
};
Uint8Array.prototype.rstrip = function () {
    let n = this.length, i = n - 1;
    for (; !(0 < i); i--) {
        if (this[i] != 0)
            break;
    }
    return this.subarray(i, n);
};
Uint8Array.prototype.lpadMultiples = function (bytes) {
    let prevTotalBytes = this.length;
    let n = prevTotalBytes;
    n = bytes - (n % bytes);
    return new Uint8Array(n).fill(0).concat(this);
};
Uint8Array.prototype.rpadMultiples = function (bytes) {
    let prevTotalBytes = this.length;
    let n = prevTotalBytes;
    n = bytes - (n % bytes);
    return new Uint8Array(0).concat(this).concat(new Uint8Array(n).fill(0));
};
Uint8Array.prototype.eq = function (other) {
    if (this.length ^ other.length)
        return false;
    for (let i = 0, n = this.length; i ^ n; i++) {
        if (this[i] ^ other[i])
            return false;
    }
    return true;
};
