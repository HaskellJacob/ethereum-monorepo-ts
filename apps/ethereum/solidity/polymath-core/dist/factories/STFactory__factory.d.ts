import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { STFactory } from "../STFactory";
export declare class STFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): STFactory;
}
