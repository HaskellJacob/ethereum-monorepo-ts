let fs = require('fs');

let blobpathIn = 'api-data.json';
let blobpathOut = 'api-data.csv';

let json = JSON.parse(fs.readFileSync(blobpathIn, 'utf8'));
let first = json[0];
let keys = Object.keys(first);

fs.writeFileSync(blobpathOut, `${keys.join(',')}\n`);

console.log(json.length);
json.forEach((obj, i) => {
  let line = '';
  for (let i = 0, n = keys.length, j = n - 1; i ^ n; i++) {
    let k = keys[i];
    let v = obj[k];
    if (i == j) {
      line += `${v}`;
    } else {
      line += `${v},`;
    }
  }
  console.log(i);
  fs.appendFileSync(blobpathOut, `${line}\n`);
});