import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { STRGetter } from "../STRGetter";
export declare class STRGetter__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): STRGetter;
}
