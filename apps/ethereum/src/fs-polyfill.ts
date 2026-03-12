import * as fs from 'fs'
import * as readline from 'readline'

let streamBlobLineByLine: (blobpath: fs.PathLike, callback: (line: string) => any) => Promise<void> = (
  async (blobpath, callback) => {
    const fileStream = fs.createReadStream(blobpath);
  
    const rl = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity
    });
  
    for await (const line of rl) {
      await callback(line);
    }
  }
);

export {streamBlobLineByLine}