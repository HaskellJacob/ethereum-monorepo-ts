import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1155 } from "../ERC1155";
export declare class ERC1155__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1155;
}
