import * as T from 'lib/Type'

type Cata<TCases extends T.Object.Record<'_'>> = (
  (T.Object.Pick<TCases, '_'> & T.Object.Partial<T.Object.Omit<TCases, '_'>>) |
  T.Object.Partial<T.Object.Pick<TCases, '_'>> & T.Object.Omit<TCases, '_'>
);

export {Cata}