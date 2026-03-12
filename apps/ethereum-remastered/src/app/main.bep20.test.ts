import fetch from 'node-fetch'
import {SignatureMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/SignatureMiddleware'

let signingKey = 'abc';
let accountIndex = 0;

function f0() {
  fetch('http://localhost:8080/pwnu/api/user', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      OMSId: 1,
      Email: 'figom70513@vasomly.com',
      FirstName: 'BullChit',
      LastName: 'Apple',
    }),
  })
    .then(_ => _.json())
    .then(console.log, console.log)
}

f0();