import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IDataStore } from "../IDataStore";
export declare class IDataStore__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IDataStore;
}
