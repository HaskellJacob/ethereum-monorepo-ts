import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { Module } from "../Module";
export declare class Module__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): Module;
}
