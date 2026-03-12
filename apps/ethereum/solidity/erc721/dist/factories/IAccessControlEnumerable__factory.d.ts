import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IAccessControlEnumerable } from "../IAccessControlEnumerable";
export declare class IAccessControlEnumerable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IAccessControlEnumerable;
}
