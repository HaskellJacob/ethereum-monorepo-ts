import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IBootstrapFeature } from "../IBootstrapFeature";
export declare class IBootstrapFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IBootstrapFeature;
}
