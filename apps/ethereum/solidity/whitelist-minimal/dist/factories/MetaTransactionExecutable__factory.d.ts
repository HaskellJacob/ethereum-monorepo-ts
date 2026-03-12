import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { MetaTransactionExecutable } from "../MetaTransactionExecutable";
export declare class MetaTransactionExecutable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): MetaTransactionExecutable;
}
