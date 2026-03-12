import { Object } from 'lib/Type/Object';
declare type Required<T extends Object> = {
    [P in keyof T]-?: T[P];
};
export { Required };
