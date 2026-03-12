import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1400 } from "../ERC1400";
export declare class ERC1400__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1400;
}
