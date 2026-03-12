import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { DataStore } from "../DataStore";
export declare class DataStore__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): DataStore;
}
