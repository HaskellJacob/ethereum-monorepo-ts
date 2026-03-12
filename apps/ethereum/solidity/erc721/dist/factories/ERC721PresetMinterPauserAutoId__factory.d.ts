import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC721PresetMinterPauserAutoId } from "../ERC721PresetMinterPauserAutoId";
export declare class ERC721PresetMinterPauserAutoId__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC721PresetMinterPauserAutoId;
}
