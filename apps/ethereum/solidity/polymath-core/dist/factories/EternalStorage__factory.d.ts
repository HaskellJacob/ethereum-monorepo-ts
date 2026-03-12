import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { EternalStorage } from "../EternalStorage";
export declare class EternalStorage__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): EternalStorage;
}
