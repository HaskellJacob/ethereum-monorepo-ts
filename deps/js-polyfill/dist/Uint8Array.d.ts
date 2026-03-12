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
    }
}
export {};
