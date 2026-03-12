import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1820ImplementerInterface } from "../ERC1820ImplementerInterface";
export declare class ERC1820ImplementerInterface__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1820ImplementerInterface;
}
