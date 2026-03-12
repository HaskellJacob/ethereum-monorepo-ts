import {Tuple} from 'lib/Type/Tuple'

type Size<TTuple extends Tuple> = TTuple['length'];

export {Size}