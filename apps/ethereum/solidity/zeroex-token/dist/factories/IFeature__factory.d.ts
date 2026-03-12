import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IFeature } from "../IFeature";
export declare class IFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IFeature;
}
