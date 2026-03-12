/** sha256sum: 84135307fb15668939da4b4ee8abc8a77cbb62b21bd255aee0de5e1a56781996 */

import * as fs from 'fs'
import * as path from 'path'
import * as C from '../../../local-deps/crypto-js'

let removeFileSync: (filepath: fs.PathLike) => void = (
  filepath => {
    if (true || fs.existsSync(filepath)) {
      let stats = fs.lstatSync(filepath);
      if (stats.isSymbolicLink() || stats.isFile()) {
        fs.unlinkSync(filepath);
      } else if (stats.isDirectory()) {
        let childFilepaths = fs.readdirSync(filepath).map(filename => path.join(filepath.toString(), filename));
        childFilepaths.forEach(filepath => {
          removeFileSync(filepath);
        });
        fs.rmdirSync(filepath);
      } else {
        throw new Error('An unexpected file type is encountered.');
      }
    } else {
      throw new Error(`The file "${filepath}" doesn't exist.`);
    }
  }
);
removeFileSync = (removeFileSync => (
  (function (): typeof removeFileSync {
    verifySha256sum(__filename);
    return removeFileSync;
  })()
))(removeFileSync);

export {removeFileSync, verifySha256sum, _verifySha256sum}

function verifySha256sum(__filename: string): void {
  let blobpathThis = __filename;

  let blobDataUTF8 = fs.readFileSync(blobpathThis, {encoding: 'utf8'});
  let blobDataLines = blobDataUTF8.split('\n');
  if (blobDataLines.length < 2) {
    throw new Error(`The file "${blobpathThis}" is invalid.`);
  }
  let matchSha256sum = blobDataLines[1].match(/\/\*\* sha256sum: (.+) \*\//);
  if (!matchSha256sum) {
    throw new Error('The sha256sum cannot be found.');
  }
  let sha256sum = matchSha256sum[1];

  blobDataUTF8 = blobDataLines.slice(2).join('\n');
  let computedSha256sum = C.SHA256(blobDataUTF8).toString();

  console.log({blobpathThis, sha256sum, computedSha256sum});
  if (sha256sum !== computedSha256sum) {
    throw new Error(`The file "${blobpathThis}" has been modified recently. Please update its sha256sum.`);
  }
}

function _verifySha256sum() {
  verifySha256sum(__filename);
}