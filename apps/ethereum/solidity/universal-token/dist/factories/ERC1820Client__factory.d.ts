import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1820Client } from "../ERC1820Client";
export declare class ERC1820Client__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1820Client;
}
