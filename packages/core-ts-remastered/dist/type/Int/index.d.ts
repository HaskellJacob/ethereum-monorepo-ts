import * as namespace from 'lib/type/Int/namespace';
type Int = number;
declare namespace Int {
    type String = string;
    namespace String {
        type _<TInt extends Int> = `${TInt}`;
    }
    export import Prev = namespace.Prev;
}
export { Int };
