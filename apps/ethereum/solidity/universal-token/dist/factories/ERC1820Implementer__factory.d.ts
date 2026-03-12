import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC1820Implementer } from "../ERC1820Implementer";
export declare class ERC1820Implementer__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC1820Implementer;
}
