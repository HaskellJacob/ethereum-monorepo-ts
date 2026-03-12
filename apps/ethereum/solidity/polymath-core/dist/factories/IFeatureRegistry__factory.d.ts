import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IFeatureRegistry } from "../IFeatureRegistry";
export declare class IFeatureRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IFeatureRegistry;
}
