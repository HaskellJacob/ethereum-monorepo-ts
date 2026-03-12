import * as T from 'lib/type'
import * as $ from 'lib/$0'

/*
const TagInternalKey = Symbol();
type TagInternalKey = typeof TagInternalKey;

interface Tag {
  readonly internalKey: TagInternalKey;
}
let Tag = $.T.Object.assign(
  <TTag extends T.String>(tag: TTag) =>
  class Tag {
    [TagInternalKey]?: TTag;
    constructor(...args: T.Any[]) {}
  }, {
    internalKey: TagInternalKey,
  }
); 

export {Tag, TagInternalKey}
export default Tag;
*/

/*
import TagInternalKey = $.TagInternalKey;
class StringKind extends $.Tag('StringKind') {
  [TagInternalKey]?: 'StringKind';
}
*/

interface Tag {
  readonly internalKey: unique symbol;
}
let Tag = $.T.Object.assign(
  <TTag extends T.String>(tag: TTag) =>
  class {
    [Tag.internalKey]?: TTag;
    constructor(...args: T.Any[]) {}
  }, {
    internalKey: Symbol(),
  } as Tag
);

export {Tag}
export default Tag;