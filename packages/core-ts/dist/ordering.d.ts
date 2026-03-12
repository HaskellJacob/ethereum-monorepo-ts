import * as T from 'lib/type';
interface StrictWeakOrdering<T> {
    (a: T, b: T): T.Bool;
}
declare namespace StrictWeakOrdering {
    interface Less {
        <T>(a: T, b: T): T.Bool;
    }
}
declare let StrictWeakOrdering: {
    min: <T>(less: StrictWeakOrdering<T>) => (...as: T[]) => T;
    max: <T_1>(less: StrictWeakOrdering<T_1>) => (...as: T_1[]) => T_1;
    less: StrictWeakOrdering.Less;
    arrayLess: <T_2>(less: StrictWeakOrdering<T_2>) => StrictWeakOrdering<T_2[]>;
};
export { StrictWeakOrdering };
