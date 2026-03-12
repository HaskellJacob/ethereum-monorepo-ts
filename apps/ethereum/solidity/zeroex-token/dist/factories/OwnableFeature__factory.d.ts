import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { OwnableFeature } from "../OwnableFeature";
export declare class OwnableFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): OwnableFeature;
}
