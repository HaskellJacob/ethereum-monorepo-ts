import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IOwnableFeature } from "../IOwnableFeature";
export declare class IOwnableFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IOwnableFeature;
}
