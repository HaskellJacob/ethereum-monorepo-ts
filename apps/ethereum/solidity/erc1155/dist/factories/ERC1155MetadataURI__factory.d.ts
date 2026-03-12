import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1155MetadataURI } from "../ERC1155MetadataURI";
export declare class ERC1155MetadataURI__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1155MetadataURI;
}
