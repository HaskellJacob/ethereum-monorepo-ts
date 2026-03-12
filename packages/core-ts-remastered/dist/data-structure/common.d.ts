import * as T from 'lib/type';
import * as $ from 'lib/$1';
interface CallMethod<TPublicCall extends T.Function, TInternalCall extends T.Function> {
    <TInternalTag extends '_' | '_dynamic' | '_static' = never>(internalTag?: TInternalTag): [
        TInternalTag
    ] extends [never] ? TPublicCall : TInternalCall;
}
declare let callMethod: (Class: $.Class, _: [internalKeys: T.Any][0]) => (internalTag?: '_' | '_dynamic' | '_static') => (key: T.Any) => [fn: T.Any][0];
export { CallMethod, callMethod, };
