import fetch from 'node-fetch'
import {SignatureMiddleware} from '@jacob-haskell-curry/ethereum/app/Middleware/SignatureMiddleware'

let signingKey = 'abc';
let accountIndex = 0;

function f0() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch(`http://localhost:8080/`, {
        headers: {
          nonce: `${nonce}`,
          signature: SignatureMiddleware.sign(signingKey, `nonce=${nonce}`)
        }
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}

function f1() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch(`http://localhost:8080/private/account`, {
        method: 'POST',
        headers: {
          nonce: `${nonce}`,
          signature: SignatureMiddleware.sign(signingKey, `nonce=${nonce}`),
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          index: accountIndex,
        })
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}


function f2() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch(`http://localhost:8080/private/account?index=${accountIndex}`, {
        headers: {
          nonce: `${nonce}`,
          signature: SignatureMiddleware.sign(signingKey, `nonce=${nonce}`),
          'content-type': 'application/json'
        },
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}

function f3() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch(`http://localhost:8080/public/deposit-address?index=${accountIndex}`, {
        headers: {
        },
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}

function f4() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch('http://localhost:8080/greenx-ws/api/GetBalance', {
        method: 'POST',
        headers: {
          nonce: `${nonce}`,
          signature: SignatureMiddleware.sign(signingKey, `nonce=${nonce}`),
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          OMSId: 1,
          AccountId: 6228,
          ProductId: 32,
        })
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}

function f5() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch('http://localhost:8080/greenx-ws/api/BuyToken', {
        method: 'POST',
        headers: {
          nonce: `${nonce}`,
          signature: SignatureMiddleware.sign(signingKey, `nonce=${nonce}`),
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          OMSId: 1,
          AccountId: 6228,
          BaseProductId: 45,
          QuoteProductId: 12,
          BaseAmount: 5000,
        })
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}

function f6() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch('http://localhost:8080/greenx-ws/api/GetTokenInfo', {
        method: 'POST',
        headers: {
          nonce: `${nonce}`,
          signature: SignatureMiddleware.sign(signingKey, `nonce=${nonce}`),
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          OMSId: 1,
          ProductId: 45,
        })
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}

function f7() {
  fetch('http://localhost:8080/public/nonce')
    .then(_ => _.json())
    .then(({nonce}) => (
      console.log({nonce}),
      fetch('http://localhost:8080/greenx-ws/api/GetRemainingPurchaseAmount', {
        method: 'POST',
        headers: {
          nonce: `${nonce}`,
          signature: SignatureMiddleware.sign(signingKey, `nonce=${nonce}`),
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          OMSId: 1,
          AccountId: 6228,
          ProductId: 45,
        })
      })
        .then(_ => _.json())
    ))
    .then(console.log, console.log)
}

f7();