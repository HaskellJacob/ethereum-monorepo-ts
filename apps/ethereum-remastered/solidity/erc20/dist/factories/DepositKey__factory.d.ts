import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { DepositKey } from "../DepositKey";
export declare class DepositKey__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): DepositKey;
}
