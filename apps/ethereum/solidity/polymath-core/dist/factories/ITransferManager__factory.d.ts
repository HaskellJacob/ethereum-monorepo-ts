import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ITransferManager } from "../ITransferManager";
export declare class ITransferManager__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ITransferManager;
}
