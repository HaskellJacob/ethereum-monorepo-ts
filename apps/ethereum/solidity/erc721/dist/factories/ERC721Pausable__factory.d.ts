import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC721Pausable } from "../ERC721Pausable";
export declare class ERC721Pausable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC721Pausable;
}
