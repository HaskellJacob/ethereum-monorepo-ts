import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IZeroEx } from "../IZeroEx";
export declare class IZeroEx__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IZeroEx;
}
