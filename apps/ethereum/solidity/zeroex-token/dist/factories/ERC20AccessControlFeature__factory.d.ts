import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC20AccessControlFeature } from "../ERC20AccessControlFeature";
export declare class ERC20AccessControlFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC20AccessControlFeature;
}
