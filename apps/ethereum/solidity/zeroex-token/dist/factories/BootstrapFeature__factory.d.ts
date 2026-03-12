import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { BootstrapFeature } from "../BootstrapFeature";
export declare class BootstrapFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): BootstrapFeature;
}
