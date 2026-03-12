import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IAccessControlFeature } from "../IAccessControlFeature";
export declare class IAccessControlFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IAccessControlFeature;
}
