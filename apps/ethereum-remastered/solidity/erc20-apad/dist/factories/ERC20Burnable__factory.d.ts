import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC20Burnable } from "../ERC20Burnable";
export declare class ERC20Burnable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC20Burnable;
}
