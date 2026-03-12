import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { SecurityToken } from "../SecurityToken";
export declare class SecurityToken__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): SecurityToken;
}
