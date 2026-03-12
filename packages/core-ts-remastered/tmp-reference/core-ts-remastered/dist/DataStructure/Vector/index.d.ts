import { Vector } from 'lib/DataStructure/Vector/Vector';
import * as T from 'lib/Type';
interface VectorES6Proxy<TValue = T.Any> extends Vector<TValue> {
}
declare class VectorES6Proxy<TValue> {
    constructor(array?: TValue[]);
}
export * from 'lib/DataStructure/Vector/Vector';
export { VectorES6Proxy as VectorES6 };
