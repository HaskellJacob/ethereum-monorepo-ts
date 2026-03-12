type _ForbidUnion<
  T, 
  U = T
> = T extends any ? U extends T ? true : false : never;
type ForbidUnion<
  T
> = _ForbidUnion<T> extends true ? T : never;

export {ForbidUnion}
export default ForbidUnion;