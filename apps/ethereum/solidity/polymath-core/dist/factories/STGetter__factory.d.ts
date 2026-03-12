import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { STGetter } from "../STGetter";
export declare class STGetter__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): STGetter;
}
