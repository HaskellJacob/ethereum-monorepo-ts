import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { FeatureRegistry } from "../FeatureRegistry";
export declare class FeatureRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): FeatureRegistry;
}
