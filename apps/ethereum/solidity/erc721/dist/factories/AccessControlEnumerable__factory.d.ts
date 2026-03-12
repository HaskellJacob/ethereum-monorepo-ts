import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { AccessControlEnumerable } from "../AccessControlEnumerable";
export declare class AccessControlEnumerable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): AccessControlEnumerable;
}
