export * from 'lib/primitive/Promise/Semaphore/impl';
import * as T from 'lib/type';
import { Semaphore } from 'lib/primitive/Promise/Semaphore/impl';
export { Semaphore as $Semaphore };
interface SemaphoreES6 extends Semaphore {
}
declare class SemaphoreES6 {
    constructor(concurrency: T.Int);
}
export { SemaphoreES6, SemaphoreES6 as Semaphore };
