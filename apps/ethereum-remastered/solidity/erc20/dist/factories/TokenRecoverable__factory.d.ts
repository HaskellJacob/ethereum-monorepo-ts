import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { TokenRecoverable } from "../TokenRecoverable";
export declare class TokenRecoverable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): TokenRecoverable;
}
