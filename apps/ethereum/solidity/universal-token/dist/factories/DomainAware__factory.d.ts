import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { DomainAware } from "../DomainAware";
export declare class DomainAware__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): DomainAware;
}
