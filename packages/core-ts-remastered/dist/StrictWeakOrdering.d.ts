import * as T from 'lib/type';
interface StrictWeakOrdering<T> {
    (a: T, b: T): T.Bool;
}
declare namespace StrictWeakOrdering {
    interface Static {
        min: <T>(less: StrictWeakOrdering<T>) => (...as: T[]) => T;
        max: <T>(less: StrictWeakOrdering<T>) => (...as: T[]) => T;
        less: <T>(less: StrictWeakOrdering<T>) => StrictWeakOrdering<T>;
        arrayLess: <T>(less: StrictWeakOrdering<T>) => StrictWeakOrdering<T[]>;
    }
}
declare let StrictWeakOrdering: StrictWeakOrdering.Static;
export { StrictWeakOrdering };
export default StrictWeakOrdering;
