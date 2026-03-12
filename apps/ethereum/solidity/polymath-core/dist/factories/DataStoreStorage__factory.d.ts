import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { DataStoreStorage } from "../DataStoreStorage";
export declare class DataStoreStorage__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): DataStoreStorage;
}
