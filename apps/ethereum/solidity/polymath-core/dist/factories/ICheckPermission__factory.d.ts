import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ICheckPermission } from "../ICheckPermission";
export declare class ICheckPermission__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ICheckPermission;
}
