declare function compose<T0, T1, T2>(...fns: [
    (_: T1) => T2,
    (_: T0) => T1
]): (_: T0) => T2;
declare function compose<T0, T1, T2, T3>(...fns: [
    (_: T2) => T3,
    (_: T1) => T2,
    (_: T0) => T1
]): (_: T0) => T3;
declare function compose<T0, T1, T2, T3, T4>(...fns: [
    (_: T3) => T4,
    (_: T2) => T3,
    (_: T1) => T2,
    (_: T0) => T1
]): (_: T0) => T4;
export { compose };
export default compose;
