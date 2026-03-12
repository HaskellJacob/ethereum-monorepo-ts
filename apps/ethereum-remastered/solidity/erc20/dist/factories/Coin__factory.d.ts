import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { Coin } from "../Coin";
export declare class Coin__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): Coin;
}
