import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC721Burnable } from "../ERC721Burnable";
export declare class ERC721Burnable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC721Burnable;
}
