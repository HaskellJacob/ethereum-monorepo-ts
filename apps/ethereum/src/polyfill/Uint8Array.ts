declare global {
  interface Uint8Array {
    concat: (this: this, ...arrays: ArrayLike<number>[]) => [newArray: this][0];
    lpad: (this: this, totalBytes: number) => [newArray: this][0];
    rpad: (this: this, totalBytes: number) => [newArray: this][0];
    lpadMultiples: (this: this, bytes: number) => [newArray: this][0];
  }
}

Uint8Array.prototype.concat = function (this, ...arrays) {
  let ln = this.length;
  arrays.forEach(array => {ln += array.length});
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

Uint8Array.prototype.lpad = function (this, totalBytes) {
  let prevTotalBytes = this.length;
  if (prevTotalBytes < totalBytes) {
    return new Uint8Array(totalBytes - prevTotalBytes).fill(0).concat(this);
  }
  return new Uint8Array().concat(this);
};

Uint8Array.prototype.rpad = function (this, totalBytes) {
  let prevTotalBytes = this.length;
  if (prevTotalBytes < totalBytes) {
    return new Uint8Array().concat(this).concat(new Uint8Array(totalBytes - prevTotalBytes).fill(0));
  }
  return new Uint8Array().concat(this);
};

Uint8Array.prototype.lpadMultiples = function (this, bytes) {
  let prevTotalBytes = this.length;
  let n = prevTotalBytes;
  n = bytes - (n % bytes);
  return new Uint8Array(n).fill(0).concat(this);
};

export {}