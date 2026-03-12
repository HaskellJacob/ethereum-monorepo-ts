import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { NoAccessControlFeature } from "../NoAccessControlFeature";
export declare class NoAccessControlFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): NoAccessControlFeature;
}
