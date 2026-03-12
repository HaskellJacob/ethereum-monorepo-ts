import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ZeroEx } from "../ZeroEx";
export declare class ZeroEx__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ZeroEx;
}
