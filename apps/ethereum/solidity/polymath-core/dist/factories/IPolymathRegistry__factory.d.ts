import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IPolymathRegistry } from "../IPolymathRegistry";
export declare class IPolymathRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IPolymathRegistry;
}
