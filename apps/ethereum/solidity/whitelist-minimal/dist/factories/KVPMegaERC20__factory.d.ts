import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { KVPMegaERC20 } from "../KVPMegaERC20";
export declare class KVPMegaERC20__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): KVPMegaERC20;
}
