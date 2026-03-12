import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IPoly } from "../IPoly";
export declare class IPoly__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IPoly;
}
