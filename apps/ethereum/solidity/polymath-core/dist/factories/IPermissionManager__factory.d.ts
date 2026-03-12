import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IPermissionManager } from "../IPermissionManager";
export declare class IPermissionManager__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IPermissionManager;
}
