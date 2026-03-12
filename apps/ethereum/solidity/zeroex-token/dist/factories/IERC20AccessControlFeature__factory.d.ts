import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC20AccessControlFeature } from "../IERC20AccessControlFeature";
export declare class IERC20AccessControlFeature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC20AccessControlFeature;
}
