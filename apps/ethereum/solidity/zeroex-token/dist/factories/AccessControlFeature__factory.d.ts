import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { AccessControlFeature } from "../AccessControlFeature";
export declare class AccessControlFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): AccessControlFeature;
}
