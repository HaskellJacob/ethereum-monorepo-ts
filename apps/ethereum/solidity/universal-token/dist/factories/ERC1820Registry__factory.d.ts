import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1820Registry } from "../ERC1820Registry";
export declare class ERC1820Registry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1820Registry;
}
