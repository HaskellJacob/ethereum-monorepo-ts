/** sha256sum: 84135307fb15668939da4b4ee8abc8a77cbb62b21bd255aee0de5e1a56781996 */
/// <reference types="node" />
import * as fs from 'fs';
declare let removeFileSync: (filepath: fs.PathLike) => void;
export { removeFileSync, verifySha256sum, _verifySha256sum };
declare function verifySha256sum(__filename: string): void;
declare function _verifySha256sum(): void;
