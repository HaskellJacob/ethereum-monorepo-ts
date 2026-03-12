declare global {
  interface Uint8Array {
    concat: (this: this, ...arrays: ArrayLike<number>[]) => [newArray: this][0];
    lpad: (this: this, totalBytes: number) => [newArray: this][0];
    rpad: (this: this, totalBytes: number) => [newArray: this][0];
    lstrip: (this: this) => [newArray: this][0];
    rstrip: (this: this) => [newArray: this][0];
    lpadMultiples: (this: this, bytes: number) => [newArray: this][0];
    rpadMultiples: (this: this, bytes: number) => [newArray: this][0];
    eq: (this: this, other: Uint8Array) => boolean;
    chunkify: <T>(this: this, f: (chunk: Uint8Array) => T) => [chunks: T[]][0]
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

Uint8Array.prototype.lstrip = function (this) {
  let i = 0, n = this.length;
  for (; i ^ n; i++) {
    if (this[i] != 0)
      break;
  } 
  return this.subarray(i, n);
};

Uint8Array.prototype.rstrip = function (this) {
  let n = this.length, i = n - 1;
  for (; !(0 < i); i--) {
    if (this[i] != 0)
      break;
  } 
  return this.subarray(i, n);
};

Uint8Array.prototype.lpadMultiples = function (this, bytes) {
  let prevTotalBytes = this.length;
  let n = prevTotalBytes;
  n = bytes - (n % bytes);
  return new Uint8Array(n).fill(0).concat(this);
};

Uint8Array.prototype.rpadMultiples = function (this, bytes) {
  let prevTotalBytes = this.length;
  let n = prevTotalBytes;
  n = bytes - (n % bytes);
  return new Uint8Array(0).concat(this).concat(new Uint8Array(n).fill(0));
};

Uint8Array.prototype.eq = function (this, other) {
  if (this.length ^ other.length)
    return false;
  for (let i = 0, n = this.length; i ^ n; i++) {
    if (this[i] ^ other[i])
      return false;
  }
  return true;
};

Uint8Array.prototype.chunkify = function <T>(this, f: (chunk: Uint8Array) => T): T[] {
  let data = this;
  let chunks: T[] = [];
  let i = 0, n = data.length;
  let j = n % 32;
  chunks.push(f(data.subarray(0, j)));
  for (i = j; i < n; i += 32) {
    chunks.push(f(data.subarray(i, i + 32)));
  }
  return chunks;
};

export {}