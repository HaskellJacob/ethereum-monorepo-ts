import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC721 } from "../ERC721";
export declare class ERC721__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC721;
}
