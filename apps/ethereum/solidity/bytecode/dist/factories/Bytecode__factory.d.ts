import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { Bytecode } from "../Bytecode";
export declare class Bytecode__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): Bytecode;
}
