import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1155TokenReceiver } from "../ERC1155TokenReceiver";
export declare class ERC1155TokenReceiver__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1155TokenReceiver;
}
