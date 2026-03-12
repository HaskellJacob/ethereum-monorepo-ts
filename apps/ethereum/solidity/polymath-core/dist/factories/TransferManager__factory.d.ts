import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { TransferManager } from "../TransferManager";
export declare class TransferManager__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): TransferManager;
}
