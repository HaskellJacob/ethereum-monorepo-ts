export * from 'lib/primitive/Promise/Throttler/impl';
import { Throttler } from 'lib/primitive/Promise/Throttler/impl';
import * as T from 'lib/type';
interface ThrottlerES6 extends Throttler {
}
declare class ThrottlerES6 {
    constructor(concurrency: T.Int);
}
export { ThrottlerES6, ThrottlerES6 as Throttler };
