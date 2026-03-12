import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { SimpleERC721 } from "../SimpleERC721";
export declare class SimpleERC721__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): SimpleERC721;
}
