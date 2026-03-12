import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { PolymathRegistry } from "../PolymathRegistry";
export declare class PolymathRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): PolymathRegistry;
}
