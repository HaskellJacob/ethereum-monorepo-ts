let {sha256} = require('emn178/sha256');

let signingKey = 'e497825accaa946bbc6605437a45f743e57a8b2a697953749f4531e75f9adb66';
let sign = message => sha256.hmac(signingKey, message);

export {sign}