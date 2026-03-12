import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1155Base } from "../ERC1155Base";
export declare class ERC1155Base__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1155Base;
}
