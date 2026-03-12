import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ISecurityTokenRegistry } from "../ISecurityTokenRegistry";
export declare class ISecurityTokenRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ISecurityTokenRegistry;
}
