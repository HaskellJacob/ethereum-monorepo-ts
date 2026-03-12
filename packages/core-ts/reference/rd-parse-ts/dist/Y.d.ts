import { T } from 'lib';
declare let Y: <TFn extends T.Fn>(gen: (f: TFn) => TFn) => TFn;
export { Y };
