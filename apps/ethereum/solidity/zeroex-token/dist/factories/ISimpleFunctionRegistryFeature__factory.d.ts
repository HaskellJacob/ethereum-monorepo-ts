import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ISimpleFunctionRegistryFeature } from "../ISimpleFunctionRegistryFeature";
export declare class ISimpleFunctionRegistryFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ISimpleFunctionRegistryFeature;
}
