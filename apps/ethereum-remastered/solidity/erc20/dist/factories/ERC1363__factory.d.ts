import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1363 } from "../ERC1363";
export declare class ERC1363__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1363;
}
