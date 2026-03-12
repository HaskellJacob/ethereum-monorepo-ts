import { T } from 'lib';
import { Tinyx } from '../tx';
declare let logger: ((print?: (...values: T.Any[]) => void) => Tinyx.Middleware);
export { logger };
declare const _default: Tinyx.Middleware;
export default _default;
