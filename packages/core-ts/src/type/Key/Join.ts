import * as T from 'lib/type'

type Join<K, P> = (
  K extends T.Key ?
  P extends T.Key ?
  `${K}${"" extends P ? "" : "."}${P}` :
  never :
  never
);

export {Join}