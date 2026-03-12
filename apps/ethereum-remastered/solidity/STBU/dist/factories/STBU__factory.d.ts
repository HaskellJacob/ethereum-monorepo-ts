import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { STBU } from "../STBU";
export declare class STBU__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): STBU;
}
