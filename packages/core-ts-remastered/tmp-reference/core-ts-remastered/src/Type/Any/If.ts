import {Any} from 'lib/Type/Any'
import {Equal} from 'lib/Type/Any/Equal'
import {Boolean} from 'lib/Type/Boolean'

type If<TBoolean extends Boolean, TThen extends Any, TElse extends Any = never> = (
  {
    0: TElse;
    1: TThen;
  }[TBoolean]
);

export {If}