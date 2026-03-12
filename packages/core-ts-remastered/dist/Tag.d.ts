import * as T from 'lib/type';
interface Tag {
    readonly internalKey: unique symbol;
}
declare let Tag: (<TTag extends string>(tag: TTag) => {
    new (...args: T.Any[]): {
        [Tag.internalKey]?: TTag | undefined;
    };
}) & Tag;
export { Tag };
export default Tag;
